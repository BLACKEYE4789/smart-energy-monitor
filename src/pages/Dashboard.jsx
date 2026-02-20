import React from 'react';
import { useEnergy } from '../context/EnergyContext';
import StatsCard from '../components/StatsCard';
import PowerChart from '../components/PowerChart';
import ApplianceCard from '../components/ApplianceCard';
import AlertsPanel from '../components/AlertsPanel';
import EfficiencyGauge from '../components/EfficiencyGauge';
import CarbonGauge from '../components/CarbonGauge';
import SolarCard from '../components/SolarCard';
import EVCard from '../components/EVCard';
import BudgetWidget from '../components/BudgetWidget';
import BatteryWidget from '../components/BatteryWidget';
import WeatherWidget from '../components/WeatherWidget';
import CoachWidget from '../components/CoachWidget';
import { Zap, Activity, IndianRupee, Home, Utensils, Bed, Bath, Wrench } from 'lucide-react';

const ROOM_ICONS = {
    'Living Room': <Home size={15} className="text-sky-400" />,
    'Kitchen': <Utensils size={15} className="text-amber-400" />,
    'Bedroom': <Bed size={15} className="text-purple-400" />,
    'Bathroom': <Bath size={15} className="text-cyan-400" />,
    'Utility': <Wrench size={15} className="text-slate-400" />,
};

export default function Dashboard() {
    const { stats, history, appliances, toggleAppliance, alerts, currentTariff } = useEnergy();

    const MAX_GRID_LOAD = 4000;
    const efficiencyScore = Math.max(0, Math.round(100 - (stats.netGridLoad / MAX_GRID_LOAD) * 100));

    // Group appliances by room
    const rooms = appliances.reduce((acc, app) => {
        const room = app.room || 'Other';
        if (!acc[room]) acc[room] = [];
        acc[room].push(app);
        return acc;
    }, {});

    return (
        <div className="dashboard-container">
            {/* Main Content */}
            <div className="dashboard-main space-y-6">

                {/* 1. Coach + Quick Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <CoachWidget />
                    </div>
                    <div className="space-y-4">
                        <StatsCard
                            title="Net Grid Load"
                            value={stats.netGridLoad}
                            unit="W"
                            icon={Activity}
                            colorClass={stats.netGridLoad === 0 ? "text-emerald-400" : "text-sky-400"}
                        />
                        <StatsCard
                            title={`Bill (${currentTariff?.label ?? 'Standard'} Rate)`}
                            value={stats.totalCost.toFixed(1)}
                            unit="₹"
                            icon={IndianRupee}
                            colorClass={currentTariff?.color ?? "text-emerald-400"}
                        />
                    </div>
                </div>

                {/* 2. Simulation Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <SolarCard />
                    <EVCard />
                    <BatteryWidget />
                    <WeatherWidget />
                </div>

                {/* 3. Budget */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <BudgetWidget />
                    <div className="md:col-span-2" />
                </div>

                {/* 4. Charts & Gauges */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 chart-container">
                        <h3 className="text-lg font-bold text-white mb-4 font-display">Real-Time Power Analysis</h3>
                        <div className="h-[250px] w-full">
                            <PowerChart history={history} />
                        </div>
                    </div>
                    <div className="space-y-6">
                        <EfficiencyGauge value={efficiencyScore} />
                        <CarbonGauge value={stats.carbonFootprint} />
                    </div>
                </div>

                {/* 5. Appliance Control — Grouped by Room */}
                <div>
                    <h3 className="text-lg font-bold text-white mb-4 font-display flex items-center gap-2">
                        <Zap size={20} className="text-amber-400" />
                        Appliance Control
                    </h3>
                    <div className="space-y-6">
                        {Object.entries(rooms).map(([room, roomAppliances]) => (
                            <div key={room}>
                                <div className="flex items-center gap-2 mb-3">
                                    {ROOM_ICONS[room] ?? <Home size={15} className="text-slate-400" />}
                                    <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">{room}</h4>
                                    <div className="flex-1 h-px bg-slate-700/50" />
                                    <span className="text-xs text-slate-500">
                                        {roomAppliances.filter(a => a.isOn).length}/{roomAppliances.length} active
                                    </span>
                                </div>
                                <div className="appliance-grid">
                                    {roomAppliances.map(app => (
                                        <ApplianceCard
                                            key={app.id}
                                            appliance={app}
                                            onToggle={toggleAppliance}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Sidebar */}
            <div className="dashboard-sidebar">
                <AlertsPanel alerts={alerts} suggestions={[]} />
            </div>

        </div>
    );
}
