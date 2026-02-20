import { useState, useEffect, useCallback } from 'react';
import { initialAppliances, SIMULATION_SPEED, ELECTRICITY_RATE, CARBON_INTENSITY } from '../simulation/constants';
import { addMinutes, getHours } from 'date-fns';

export function useEnergySimulation() {
    const [time, setTime] = useState(new Date()); // Simulation time
    const [appliances, setAppliances] = useState(initialAppliances);
    const [stats, setStats] = useState({
        currentLoad: 0, // Watts
        totalEnergy: 0, // kWh
        totalCost: 0, // Currency
        carbonFootprint: 0, // kg CO2
    });

    // History for charts (last 20 points)
    const [history, setHistory] = useState([]);

    // AI Analysis State
    const [alerts, setAlerts] = useState([]);
    const [suggestions, setSuggestions] = useState([]);

    // Advanced Features
    const [isSolarEnabled, setIsSolarEnabled] = useState(false);

    const resetSimulation = useCallback(() => {
        setTime(new Date());
        setAppliances(initialAppliances);
        setStats({
            currentLoad: 0,
            totalEnergy: 0,
            totalCost: 0,
            carbonFootprint: 0,
            solarGeneration: 0
        });
        setHistory([]);
        setAlerts([]);
        setSuggestions([]);
    }, []);

    // Toggle Appliance
    const toggleAppliance = (id) => {
        setAppliances(prev => prev.map(app =>
            app.id === id ? { ...app, isOn: !app.isOn } : app
        ));
    };

    // Simulation Tick
    useEffect(() => {
        const interval = setInterval(() => {
            setTime(prevTime => {
                const newTime = addMinutes(prevTime, 1);

                // Calculate Real-time Load
                let activeLoad = 0;
                appliances.forEach(app => {
                    if (app.isOn) {
                        // Add random noise (+/- 5%) to make it look real
                        const noise = (Math.random() - 0.5) * 0.1 * app.power;
                        activeLoad += app.power + noise;
                    }
                });

                // Ensure load isn't negative due to noise
                activeLoad = Math.max(0, activeLoad);

                // Solar Logic
                let solarGeneration = 0;
                if (isSolarEnabled) {
                    const hour = getHours(newTime);
                    if (hour >= 6 && hour < 18) {
                        // Simple bell curve like simulation
                        const peakSolar = 2000; // 2kW system
                        // Normalize hour 6-18 to 0-PI
                        const solarFactor = Math.sin(((hour - 6) / 12) * Math.PI);
                        solarGeneration = peakSolar * solarFactor;
                        // Add some noise
                        solarGeneration += (Math.random() - 0.5) * 100;
                        solarGeneration = Math.max(0, solarGeneration);
                    }
                }

                // Net Grid Load (Power drawn from grid)
                // For simplicity, we assume we use all solar first.
                // If Solar > ActiveLoad, NetLoad is 0 (export ignored for bill, but beneficial)
                // But for "Net Metering" simulation, we might want to track export.
                // Let's keep it simple: Bill is based on Net Import.
                const netGridLoad = Math.max(0, activeLoad - solarGeneration);

                setStats(prev => {
                    // Energy in kWh for 1 minute
                    const energyIncrement = (netGridLoad * (1 / 60)) / 1000;
                    const newTotalEnergy = prev.totalEnergy + energyIncrement;

                    return {
                        currentLoad: activeLoad,
                        netGridLoad,
                        solarGeneration,
                        totalEnergy: newTotalEnergy,
                        totalCost: newTotalEnergy * ELECTRICITY_RATE,
                        carbonFootprint: newTotalEnergy * CARBON_INTENSITY
                    };
                });

                // Update History
                setHistory(prev => {
                    const newPoint = { time: new Date(), value: netGridLoad, solar: solarGeneration };
                    const newHistory = [...prev, newPoint];
                    if (newHistory.length > 30) return newHistory.slice(1);
                    return newHistory;
                });

                // AI Analysis (Rule-Based)
                const currentHour = getHours(prevTime); // Use prevTime as it's the state before update, close enough
                const isPeakHour = currentHour >= 18 && currentHour <= 21; // 6 PM - 9 PM

                const newAlerts = [];
                const newSuggestions = [];

                // High Usage Alert
                if (activeLoad > 2000) {
                    newAlerts.push({ id: 'high-load', type: 'warning', message: 'High Power Usage Detected (> 2kW)' });
                }

                // Peak Hour Logic
                if (isPeakHour) {
                    newAlerts.push({ id: 'peak-hour', type: 'info', message: 'Peak Hours (6 PM - 9 PM) Active' });

                    appliances.forEach(app => {
                        if (app.isOn && (app.category === 'HVAC' || app.category === 'Appliances')) {
                            newSuggestions.push({ id: `opt-${app.id}`, message: `Consider turning off ${app.name} to save ~₹${(app.power * 3 * ELECTRICITY_RATE / 1000).toFixed(1)}` });
                        }
                    });
                }

                setAlerts(newAlerts);
                setSuggestions(newSuggestions);

                return newTime;
            });

        }, 1000); // Update every 1 real second

        return () => clearInterval(interval);
    }, [appliances]);

    return {
        time,
        appliances,
        stats,
        history,
        alerts,
        suggestions,
        isSolarEnabled,
        setIsSolarEnabled,
        resetSimulation,
        toggleAppliance
    };
}
