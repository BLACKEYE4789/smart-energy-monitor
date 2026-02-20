import React from 'react';
import { useEnergy } from '../context/EnergyContext';
import { getHours } from 'date-fns';
import { Zap, Sun, Clock, Activity, AlertTriangle, CheckCircle2, Battery, Gauge } from 'lucide-react';

export default function GridStatus() {
    const { stats, time, appliances, isSolarEnabled } = useEnergy();
    const hour = getHours(time);
    const isPeakHour = hour >= 18 && hour <= 21;
    const isDaytime = hour >= 6 && hour < 18;
    const activeCount = appliances.filter(a => a.isOn).length;

    const MAX_LOAD = 5000; // Standard Grid Limit
    const loadPercent = Math.round((stats.currentLoad / MAX_LOAD) * 100);

    // Grid stability based on load
    const gridStability = loadPercent < 40 ? 'Stable' : loadPercent < 70 ? 'Moderate' : 'Strained';
    const gridColor = loadPercent < 40 ? 'emerald' : loadPercent < 70 ? 'amber' : 'red';

    // Simulated grid frequency (slight variation around 50Hz)
    const frequency = (50 + (Math.random() * 0.1 - 0.05)).toFixed(2);
    const voltage = Math.round(228 + Math.random() * 4);

    const colorClasses = {
        emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
        amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
        red: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
        sky: { bg: 'bg-sky-500/10', border: 'border-sky-500/30', text: 'text-sky-400' },
    };

    const gc = colorClasses[gridColor];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold font-display text-white">Grid Status</h2>

            {/* Grid Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Grid Stability */}
                <div className={`card ${gc.bg} border ${gc.border} p-5`}>
                    <div className="flex items-center gap-3 mb-3">
                        <Activity size={20} className={gc.text} />
                        <span className="text-sm text-slate-400">Grid Stability</span>
                    </div>
                    <p className={`text-xl font-bold ${gc.text}`}>{gridStability}</p>
                    <p className="text-xs text-slate-500 mt-1">Load: {loadPercent}% of capacity</p>
                </div>

                {/* Frequency */}
                <div className="card bg-slate-800/50 border border-slate-700/50 p-5">
                    <div className="flex items-center gap-3 mb-3">
                        <Gauge size={20} className="text-sky-400" />
                        <span className="text-sm text-slate-400">Frequency</span>
                    </div>
                    <p className="text-xl font-bold text-sky-400">{frequency} Hz</p>
                    <p className="text-xs text-slate-500 mt-1">Voltage: {voltage}V</p>
                </div>

                {/* Solar Feed-in */}
                <div className={`card ${isSolarEnabled && isDaytime ? 'bg-amber-500/10 border-amber-500/30' : 'bg-slate-800/50 border-slate-700/50'} border p-5`}>
                    <div className="flex items-center gap-3 mb-3">
                        <Sun size={20} className={isSolarEnabled && isDaytime ? 'text-amber-400' : 'text-slate-500'} />
                        <span className="text-sm text-slate-400">Solar Feed-in</span>
                    </div>
                    <p className={`text-xl font-bold ${isSolarEnabled && isDaytime ? 'text-amber-400' : 'text-slate-500'}`}>
                        {stats.solarGeneration.toFixed(0)} W
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        {!isSolarEnabled ? 'Solar disabled' : isDaytime ? 'Active generation' : 'Night — no output'}
                    </p>
                </div>

                {/* Peak Hour Status */}
                <div className={`card ${isPeakHour ? 'bg-red-500/10 border-red-500/30' : 'bg-emerald-500/10 border-emerald-500/30'} border p-5`}>
                    <div className="flex items-center gap-3 mb-3">
                        <Clock size={20} className={isPeakHour ? 'text-red-400' : 'text-emerald-400'} />
                        <span className="text-sm text-slate-400">Tariff Period</span>
                    </div>
                    <p className={`text-xl font-bold ${isPeakHour ? 'text-red-400' : 'text-emerald-400'}`}>
                        {isPeakHour ? 'Peak Hours' : 'Off-Peak'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        {isPeakHour ? '6–9 PM • Higher rates' : 'Standard rates apply'}
                    </p>
                </div>
            </div>

            {/* Load Distribution */}
            <div className="card p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Battery size={20} className="text-sky-400" /> Load Distribution
                </h3>
                <div className="space-y-3">
                    {appliances.map(app => {
                        const appPercent = Math.round((app.power / MAX_LOAD) * 100);
                        return (
                            <div key={app.id} className="flex items-center gap-3">
                                <span className={`w-3 h-3 rounded-full shrink-0 ${app.isOn ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                                <span className="text-sm text-slate-300 w-40 shrink-0">{app.name}</span>
                                <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${app.isOn ? 'bg-sky-500' : 'bg-slate-700'}`}
                                        style={{ width: `${app.isOn ? appPercent : 0}%` }}
                                    />
                                </div>
                                <span className="text-xs text-slate-500 w-16 text-right">{app.isOn ? `${app.power}W` : 'OFF'}</span>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700/50 flex justify-between text-sm">
                    <span className="text-slate-400">{activeCount}/{appliances.length} appliances active</span>
                    <span className="text-white font-bold">Total: {stats.currentLoad}W / {MAX_LOAD}W</span>
                </div>
            </div>

            {/* Status Indicator */}
            <div className={`card p-4 flex items-center gap-3 ${gc.bg} border ${gc.border}`}>
                {loadPercent < 70 ? (
                    <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />
                ) : (
                    <AlertTriangle size={20} className="text-red-400 shrink-0" />
                )}
                <p className="text-sm text-slate-300">
                    {loadPercent < 40
                        ? 'Grid is operating normally. All systems within safe parameters.'
                        : loadPercent < 70
                            ? 'Moderate load detected. Consider turning off non-essential appliances.'
                            : 'High load warning! Risk of circuit overload. Reduce consumption immediately.'}
                </p>
            </div>
        </div>
    );
}
