import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { initialAppliances, ELECTRICITY_RATE, CARBON_INTENSITY, TARIFFS, getTariffForHour, WEATHER_TYPES } from '../simulation/constants';
import { addMinutes, getHours } from 'date-fns';
import toast from 'react-hot-toast';

const EnergyContext = createContext();

export function EnergyProvider({ children }) {
    const [time, setTime] = useState(new Date());
    const [appliances, setAppliances] = useState(
        initialAppliances.map(a => ({ ...a, consumption: 0, runtimeMinutes: 0 }))
    );

    // Core Stats
    const [stats, setStats] = useState({
        currentLoad: 0,
        netGridLoad: 0,
        solarGeneration: 0,
        batteryContribution: 0,
        totalEnergy: 0,
        totalCost: 0,
        carbonFootprint: 0,
        treesSaved: 0,
        carKmEquivalent: 0
    });

    // Extended Features State
    const [ev, setEv] = useState({
        connected: false,
        isCharging: false,
        batteryLevel: 40, // %
        targetLevel: 80,
        capacity: 40, // kWh battery size
        power: 3500 // 3.5kW charger
    });

    const [solar, setSolar] = useState({
        enabled: true,
        capacity: 2000, // 2kW system
        efficiency: 100 // %
    });

    // Home Battery (Powerwall-style)
    const [homeBattery, setHomeBattery] = useState({
        enabled: true,
        charge: 0,       // Wh currently stored — starts empty, charges via solar
        capacity: 13500, // 13.5 kWh (Powerwall)
        maxChargeRate: 3500,   // W
        maxDischargeRate: 4600, // W
        isCharging: false,
        isDischarging: false,
    });

    // Weather
    const [weather, setWeather] = useState('Sunny');
    const weatherTickRef = useRef(0);

    // Time-of-Use Tariff (dynamic)
    const [currentTariff, setCurrentTariff] = useState(TARIFFS.standard);

    const [budget, setBudget] = useState({
        limit: 3000, // Monthly budget in INR
        spent: 0,
        projected: 3200
    });

    const [coach, setCoach] = useState({
        messages: ["Welcome due to high solar output! 🌞"],
        score: 85,
        streak: 3
    });

    const [history, setHistory] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isOffline, setIsOffline] = useState(false);
    const [speedMultiplier, setSpeedMultiplier] = useState(1);
    const smoothedLoadRef = useRef(0);

    // Dynamic Settings
    const [electricityRate, setElectricityRate] = useState(ELECTRICITY_RATE);
    const [carbonIntensity, setCarbonIntensity] = useState(CARBON_INTENSITY);
    const [notifications, setNotifications] = useState(true);

    // Scheduling
    const [schedules, setSchedules] = useState([]);
    const [activeCutoffs, setActiveCutoffs] = useState([]);

    // Helper: Time to Minutes
    const timeToMinutes = (timeStr) => {
        const [h, m] = timeStr.split(':').map(Number);
        return h * 60 + m;
    };

    // Repair Appliance Health
    const repairAppliance = useCallback((id) => {
        setAppliances(prev => prev.map(a => a.id === id ? { ...a, health: 100 } : a));
        toast.success('Appliance repaired! Health restored to 100% 🔧');
    }, []);

    const addSchedule = useCallback((schedule) => {
        const currentMinutes = getHours(time) * 60 + time.getMinutes();
        const startMinutes = timeToMinutes(schedule.startTime);

        if (!schedule.repeat) {
            if (startMinutes < currentMinutes) {
                toast.error("Cannot schedule in the past!");
                return;
            }
        }

        setSchedules(prev => [...prev, {
            ...schedule,
            id: Date.now().toString(),
            active: true,
            executedToday: false,
            repeat: schedule.repeat ?? true
        }]);
        toast.success("Schedule Added");
    }, [time]);

    const deleteSchedule = useCallback((id) => {
        setSchedules(prev => prev.filter(s => s.id !== id));
        toast.success("Schedule Removed");
    }, []);

    // Toggle Appliance
    const toggleAppliance = useCallback((id) => {
        setAppliances(prev => prev.map(app =>
            app.id === id ? { ...app, isOn: !app.isOn } : app
        ));
    }, []);

    // EV Controls
    const toggleEVCharging = useCallback(() => {
        setEv(prev => ({
            ...prev,
            isCharging: !prev.isCharging,
            connected: !prev.isCharging ? true : prev.connected
        }));
    }, []);

    const updateBudget = useCallback((newLimit) => {
        setBudget(prev => ({ ...prev, limit: newLimit }));
    }, []);

    // Reset Simulation
    const resetSimulation = useCallback(() => {
        setTime(new Date());
        setAppliances(initialAppliances.map(a => ({ ...a, consumption: 0, runtimeMinutes: 0 })));
        setStats({
            currentLoad: 0, netGridLoad: 0, solarGeneration: 0, batteryContribution: 0,
            totalEnergy: 0, totalCost: 0, carbonFootprint: 0,
            treesSaved: 0, carKmEquivalent: 0
        });
        setEv(prev => ({ ...prev, batteryLevel: 40, isCharging: false }));
        setHomeBattery(prev => ({ ...prev, charge: 0, isCharging: false, isDischarging: false }));
        setBudget(prev => ({ ...prev, spent: 0 }));
        setHistory([]);
        setAlerts([]);
        weatherTickRef.current = 0;
    }, []);


    // Simulation Tick
    useEffect(() => {
        if (!isPlaying) return;

        const intervalMs = 1000 / speedMultiplier;

        const interval = setInterval(() => {
            const newTime = addMinutes(time, 1);
            const hour = getHours(newTime);
            const currentMinutes = hour * 60 + newTime.getMinutes();

            // --- Weather Change (every ~120 sim minutes) ---
            weatherTickRef.current += 1;
            if (weatherTickRef.current >= 120) {
                weatherTickRef.current = 0;
                const types = Object.keys(WEATHER_TYPES);
                // Weighted: Sunny more likely
                const weights = [0.55, 0.25, 0.15, 0.05];
                const rand = Math.random();
                let cumulative = 0;
                for (let i = 0; i < types.length; i++) {
                    cumulative += weights[i];
                    if (rand < cumulative) {
                        const newWeather = types[i];
                        setWeather(newWeather);

                        const isNight = hour < 6 || hour >= 18;
                        let displayLabel = newWeather;
                        let displayIcon = WEATHER_TYPES[newWeather].icon;

                        if (isNight) {
                            if (newWeather === 'Sunny') { displayLabel = 'Clear Night'; displayIcon = '🌙'; }
                            else if (newWeather === 'Cloudy') { displayLabel = 'Cloudy Night'; displayIcon = '☁️'; }
                            else if (newWeather === 'Rainy') { displayLabel = 'Rainy Night'; displayIcon = '🌧️'; }
                            else if (newWeather === 'Stormy') { displayLabel = 'Stormy Night'; displayIcon = '⛈️'; }
                        }

                        if (notifications) toast(`Weather changed: ${displayIcon} ${displayLabel}`, { icon: null });
                        break;
                    }
                }
            }

            // --- TOU Tariff Update ---
            const tariff = getTariffForHour(hour);
            setCurrentTariff(tariff);
            const activeRate = tariff.rate;

            // --- PRE-PASS: Find which appliances scheduled to turn ON ---
            const appliancesToTurnOn = new Set();
            const schedulesToUpdate = [];
            const newCutoffsFromSchedules = [];

            schedules.forEach(sch => {
                if (sch.active && !sch.executedToday) {
                    const startMinutes = timeToMinutes(sch.startTime);
                    if (currentMinutes >= startMinutes && currentMinutes < startMinutes + 5) {
                        appliancesToTurnOn.add(sch.applianceId);
                        schedulesToUpdate.push({ id: sch.id, repeat: sch.repeat });
                        newCutoffsFromSchedules.push({
                            applianceId: sch.applianceId,
                            endTimeMinutes: startMinutes + parseInt(sch.duration)
                        });
                        const appName = initialAppliances.find(a => a.id === sch.applianceId)?.name || "Appliance";
                        if (notifications) toast(`Scheduled Start: ${appName}`, { icon: '⏰' });
                    }
                }
            });

            if (schedulesToUpdate.length > 0) {
                const toDelete = schedulesToUpdate.filter(s => !s.repeat).map(s => s.id);
                const toMarkDone = schedulesToUpdate.filter(s => s.repeat).map(s => s.id);
                if (toDelete.length > 0) setSchedules(prev => prev.filter(s => !toDelete.includes(s.id)));
                if (toMarkDone.length > 0) setSchedules(prev => prev.map(s => toMarkDone.includes(s.id) ? { ...s, executedToday: true } : s));
                if (newCutoffsFromSchedules.length > 0) setActiveCutoffs(prev => [...prev, ...newCutoffsFromSchedules]);
            }

            // Daily Reset
            if (hour === 0 && newTime.getMinutes() === 0) {
                setSchedules(prev => prev.map(s => ({ ...s, executedToday: false })));
            }

            // Clean up expired cutoffs
            if (activeCutoffs.some(c => currentMinutes >= c.endTimeMinutes)) {
                setActiveCutoffs(prev => prev.filter(c => currentMinutes < c.endTimeMinutes));
            }

            // 1. Appliance Load + Health Degradation
            let activeLoad = 0;
            const updatedAppliances = appliances.map(app => {
                const activeCutoff = activeCutoffs.find(c => c.applianceId === app.id);
                let shouldTurnOff = activeCutoff && currentMinutes >= activeCutoff.endTimeMinutes;
                const scheduledOn = appliancesToTurnOn.has(app.id);

                if (shouldTurnOff && app.isOn && !scheduledOn) {
                    return { ...app, isOn: false };
                }

                const isNowOn = app.isOn || scheduledOn;

                if (isNowOn) {
                    activeLoad += app.power;
                    const appEnergy = (app.power * (1 / 60)) / 1000;
                    // Health degrades slightly when running (max 0.05% per minute)
                    const healthDecay = app.health > 20 ? (Math.random() < 0.01 ? 0.1 : 0) : 0;
                    const newHealth = Math.max(10, app.health - healthDecay);
                    if (healthDecay > 0 && newHealth < 50 && app.health >= 50 && notifications) {
                        toast.error(`⚠️ ${app.name} health critical!`);
                    }
                    return {
                        ...app, isOn: true,
                        consumption: (app.consumption || 0) + appEnergy,
                        runtimeMinutes: (app.runtimeMinutes || 0) + 1,
                        health: newHealth
                    };
                }
                return app;
            });

            // 2. Solar Output (weather-adjusted)
            let solarGeneration = 0;
            if (solar.enabled && hour >= 6 && hour < 18) {
                const daylightFactor = (hour - 6) / 12;
                solarGeneration = solar.capacity * Math.sin(daylightFactor * Math.PI);
                const noise = 1 - (Math.random() * 0.1);
                // Apply weather multiplier
                const weatherMultiplier = WEATHER_TYPES[weather]?.solarMultiplier ?? 1.0;
                solarGeneration *= noise * weatherMultiplier * (solar.efficiency / 100);
            }

            // 3. EV Logic
            let newEv = { ...ev };
            let evLoad = 0;
            if (newEv.connected && newEv.isCharging) {
                if (newEv.batteryLevel < newEv.targetLevel) {
                    evLoad = newEv.power;
                    const energyKWh = (newEv.power / 1000) * (1 / 60);
                    const percentAdded = (energyKWh / newEv.capacity) * 100;
                    newEv.batteryLevel = Math.min(newEv.targetLevel, newEv.batteryLevel + percentAdded);
                    if (newEv.batteryLevel >= newEv.targetLevel) {
                        newEv.isCharging = false;
                        toast.success("EV Fully Charged! 🚗⚡");
                    }
                }
            }

            const totalLoad = activeLoad + evLoad;

            // 4. Home Battery Logic
            let newBattery = { ...homeBattery };
            let batteryContribution = 0;

            if (homeBattery.enabled && !isOffline) {
                const surplusSolar = solarGeneration - totalLoad;

                if (surplusSolar > 0) {
                    // Excess solar: charge battery
                    const chargeAmount = Math.min(surplusSolar * (1 / 60), homeBattery.maxChargeRate * (1 / 60));
                    const energyToStore = Math.min(chargeAmount, (homeBattery.capacity - homeBattery.charge));
                    newBattery.charge = newBattery.charge + energyToStore;
                    newBattery.isCharging = energyToStore > 0;
                    newBattery.isDischarging = false;
                } else if (surplusSolar < 0 && newBattery.charge > 0) {
                    // Deficit: discharge battery to cover
                    const deficit = Math.abs(surplusSolar);
                    const dischargeRate = Math.min(deficit, homeBattery.maxDischargeRate);
                    const energyFromBattery = Math.min(dischargeRate * (1 / 60), newBattery.charge);
                    batteryContribution = energyFromBattery * 60; // convert back to W for display
                    newBattery.charge = Math.max(0, newBattery.charge - energyFromBattery);
                    newBattery.isCharging = false;
                    newBattery.isDischarging = energyFromBattery > 0;
                } else {
                    newBattery.isCharging = false;
                    newBattery.isDischarging = false;
                }
            }

            // 5. Grid Logic
            let netGridLoad = 0;
            if (isOffline) {
                netGridLoad = 0;
            } else {
                netGridLoad = Math.max(0, totalLoad - solarGeneration - batteryContribution);
            }

            // 6. Update Stats (all cumulative values use functional prev form to avoid stale closures)
            const energyIncrement = (netGridLoad / 1000) * (1 / 60);
            const solarIncrement = (solarGeneration / 1000) * (1 / 60);
            const savedCarbonIncrement = solarIncrement * carbonIntensity;
            const costIncrement = energyIncrement * activeRate;
            const carbonIncrement = energyIncrement * carbonIntensity;

            setAppliances(updatedAppliances);
            setEv(newEv);
            setHomeBattery(newBattery);
            setTime(newTime);

            setStats(prev => ({
                currentLoad: Math.round(totalLoad),
                netGridLoad: Math.round(netGridLoad),
                solarGeneration: Math.round(solarGeneration),
                batteryContribution: Math.round(batteryContribution),
                totalEnergy: prev.totalEnergy + energyIncrement,
                totalCost: prev.totalCost + costIncrement,       // ✅ functional prev — no stale closure
                carbonFootprint: prev.carbonFootprint + carbonIncrement, // ✅ functional prev
                treesSaved: prev.treesSaved + (savedCarbonIncrement / 10),
                carKmEquivalent: prev.carKmEquivalent + (savedCarbonIncrement / 0.12)
            }));

            // Budget spent mirrors stats.totalCost — update to keep in sync
            setBudget(prev => ({
                ...prev,
                spent: prev.spent + costIncrement
            }));

            // 7. Alerts & Coach
            const currentAlerts = [];
            const newCoachMessages = [...coach.messages];

            if (isOffline && totalLoad > solarGeneration) {
                currentAlerts.push({ id: 'blackout', type: 'critical', message: `Grid Down! Deficit: ${Math.round(totalLoad - solarGeneration)}W` });
            }
            if (hour >= 18 && hour <= 21) {
                currentAlerts.push({ id: 'peak', type: 'warning', message: 'Peak Hours (6-9 PM) — Rate: ₹12/kWh' });
                if (Math.random() > 0.95) newCoachMessages[0] = "💸 Peak Tariff active. Shift heavy loads to after 10 PM.";
            }
            if (solarGeneration > 1000 && newEv.connected && !newEv.isCharging && newEv.batteryLevel < 80) {
                currentAlerts.push({ id: 'ev-opt', type: 'success', message: 'Excess Solar! Plug in EV now.' });
                if (Math.random() > 0.9) newCoachMessages[0] = "Great time to charge your EV with free solar energy!";
            }
            if (solarGeneration > totalLoad && newBattery.charge >= newBattery.capacity * 0.95 && Math.random() > 0.97) {
                newCoachMessages[0] = "🔋 Battery full + 100% Solar! You're exporting to the grid.";
            }
            if (solarGeneration > totalLoad && Math.random() > 0.98) {
                newCoachMessages[0] = "You are running 100% on clean energy right now! 🌱";
            }
            // Low battery warning
            if (newBattery.charge < newBattery.capacity * 0.1 && newBattery.isDischarging) {
                currentAlerts.push({ id: 'low-battery', type: 'warning', message: `Home Battery low (${Math.round((newBattery.charge / newBattery.capacity) * 100)}%)` });
            }
            // Health alerts
            const criticalAppliance = updatedAppliances.find(a => a.health < 40 && a.isOn);
            if (criticalAppliance) {
                currentAlerts.push({ id: `health-${criticalAppliance.id}`, type: 'critical', message: `${criticalAppliance.name} needs maintenance!` });
            }
            // Weather-based coach
            // Weather-based coach
            const isNight = hour < 6 || hour >= 18;
            if (!isNight && (weather === 'Cloudy' || weather === 'Rainy') && newBattery.charge < newBattery.capacity * 0.5 && Math.random() > 0.97) {
                newCoachMessages[0] = `${WEATHER_TYPES[weather].icon} ${weather} day — battery at ${Math.round((newBattery.charge / newBattery.capacity) * 100)}%. Consider shifting loads.`;
            }
            if (isNight && newBattery.charge < newBattery.capacity * 0.3 && Math.random() > 0.98) {
                newCoachMessages[0] = `🌙 Overnight battery at ${Math.round((newBattery.charge / newBattery.capacity) * 100)}%. Conservation recommended.`;
            }

            setAlerts(currentAlerts);
            if (newCoachMessages[0] !== coach.messages[0]) {
                setCoach(prev => ({ ...prev, messages: newCoachMessages }));
            }

            // History
            setHistory(prev => {
                const pt = { time: newTime, grid: netGridLoad, solar: solarGeneration, load: totalLoad, battery: batteryContribution };
                const nh = [...prev, pt];
                if (nh.length > 60) return nh.slice(1);
                return nh;
            });

        }, intervalMs);

        return () => clearInterval(interval);
    }, [appliances, ev, solar, homeBattery, weather, isPlaying, speedMultiplier, isOffline, time, electricityRate, carbonIntensity, schedules, activeCutoffs, notifications, coach.messages]);

    return (
        <EnergyContext.Provider value={{
            time, appliances, stats, history, alerts,
            solar, setSolar,
            ev, setEv, toggleEVCharging,
            homeBattery, setHomeBattery,
            weather, currentTariff,
            budget, updateBudget,
            coach,
            isPlaying, setIsPlaying,
            isOffline, setIsOffline,
            speedMultiplier, setSpeedMultiplier,
            toggleAppliance, repairAppliance, resetSimulation,
            electricityRate, setElectricityRate,
            carbonIntensity, setCarbonIntensity,
            notifications, setNotifications,
            schedules, addSchedule, deleteSchedule
        }}>
            {children}
        </EnergyContext.Provider>
    );
}

export function useEnergy() {
    return useContext(EnergyContext);
}
