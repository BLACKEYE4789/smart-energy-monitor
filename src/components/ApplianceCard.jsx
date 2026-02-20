import React, { useState } from 'react';
import { Tv, Thermometer, Lightbulb, Fan, Zap, Clock, Trash2, Wrench, Droplets } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';
import ScheduleModal from './ScheduleModal';

const getIcon = (appliance) => {
    if (appliance.icon) return <span className="text-2xl">{appliance.icon}</span>;
    switch (appliance.category) {
        case 'Comfort': return <Fan size={24} />;
        case 'Lighting': return <Lightbulb size={24} />;
        case 'HVAC': return <Thermometer size={24} />;
        case 'Entertainment': return <Tv size={24} />;
        default: return <Zap size={24} />;
    }
};

const getHealthColor = (health) => {
    if (health > 70) return { bar: 'bg-emerald-500', text: 'text-emerald-400' };
    if (health > 40) return { bar: 'bg-amber-500', text: 'text-amber-400' };
    return { bar: 'bg-red-500', text: 'text-red-400' };
};

export default function ApplianceCard({ appliance, onToggle }) {
    const { schedules, addSchedule, deleteSchedule, repairAppliance } = useEnergy();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const mySchedules = schedules
        .filter(s => s.applianceId === appliance.id)
        .sort((a, b) => {
            const [h1, m1] = a.startTime.split(':').map(Number);
            const [h2, m2] = b.startTime.split(':').map(Number);
            return (h1 * 60 + m1) - (h2 * 60 + m2);
        });
    const nextSchedule = mySchedules.find(s => !s.executedToday);

    const handleSaveSchedule = (data) => {
        addSchedule({
            applianceId: appliance.id,
            startTime: data.startTime,
            duration: data.duration,
            repeat: data.repeat
        });
    };

    const health = appliance.health ?? 100;
    const healthColors = getHealthColor(health);
    const needsRepair = health < 70;
    const runtime = appliance.runtimeMinutes || 0;
    const formatRuntime = (mins) => {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        if (h > 0) return `${h}h ${m}m`;
        return `${m}m`;
    };

    return (
        <div className={`appliance-card border transition-all duration-300 relative group ${appliance.isOn ? 'border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : needsRepair ? 'border-red-500/40' : 'border-slate-700/50'}`}>

            <div className="flex justify-between items-start mb-4">
                {/* Icon */}
                <div className={`p-3 rounded-xl transition-colors ${appliance.isOn ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                    {getIcon(appliance)}
                </div>

                {/* Status Row */}
                <div className="flex items-center gap-2">
                    {needsRepair && (
                        <button
                            onClick={() => repairAppliance(appliance.id)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Repair appliance"
                        >
                            <Wrench size={14} />
                        </button>
                    )}
                    <label className="relative inline-flex items-center cursor-pointer w-12 h-6">
                        <input type="checkbox" className="sr-only peer" checked={appliance.isOn} onChange={() => onToggle(appliance.id)} />
                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500" />
                    </label>
                </div>
            </div>

            {/* Content */}
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="text-base font-bold text-white">{appliance.name}</h3>
                    <p className="text-sm text-slate-400">{appliance.power}W</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-sky-400 hover:bg-slate-700 transition-colors"
                >
                    <Clock size={15} />
                </button>
            </div>

            {/* Health Bar */}
            <div className="mb-2">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Health</span>
                    <span className={`text-[10px] font-bold ${healthColors.text}`}>{Math.round(health)}%</span>
                </div>
                <div className="h-1.5 bg-slate-700/50 rounded-full overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${healthColors.bar}`}
                        style={{ width: `${health}%` }}
                    />
                </div>
            </div>

            {/* Active Schedule Indicator */}
            {nextSchedule && (
                <div className="mb-2 px-2 py-1.5 bg-sky-500/10 border border-sky-500/20 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <Clock size={11} className="text-sky-400" />
                        <span className="text-[10px] text-sky-300 font-medium">Next: {nextSchedule.startTime} ({nextSchedule.duration}m)</span>
                    </div>
                    <button onClick={() => deleteSchedule(nextSchedule.id)} className="text-slate-500 hover:text-rose-400">
                        <Trash2 size={11} />
                    </button>
                </div>
            )}

            {/* Footer Info */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                <div className="flex items-center gap-1">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Runtime:</span>
                    <span className="text-xs text-slate-300 font-mono">{formatRuntime(runtime)}</span>
                </div>
                <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${appliance.isOn ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : needsRepair ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-slate-700/50 text-slate-500 border-slate-600'}`}>
                    {appliance.isOn ? 'Running' : needsRepair ? '⚠ Needs Repair' : 'Offline'}
                </div>
            </div>

            <ScheduleModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveSchedule}
                applianceName={appliance.name}
            />
        </div>
    );
}
