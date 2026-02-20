import React from 'react';
import { Battery, BatteryCharging, Plug, Zap } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';

export default function EVCard() {
    const { ev, toggleEVCharging } = useEnergy();

    // Battery Color Logic
    const getBatteryColor = (level) => {
        if (level < 20) return 'text-rose-400 bg-rose-500';
        if (level < 50) return 'text-amber-400 bg-amber-500';
        return 'text-emerald-400 bg-emerald-500';
    };

    const colorClass = getBatteryColor(ev.batteryLevel);

    return (
        <div className="bg-[#1e293b] rounded-xl p-5 border border-slate-700/50 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-slate-800/50 ${colorClass.split(' ')[0]}`}>
                    {ev.isCharging ? (
                        <BatteryCharging size={24} className="animate-pulse" />
                    ) : (
                        <Battery size={24} />
                    )}
                </div>
                <div className="text-xs font-mono text-slate-500">
                    {ev.capacity} kWh
                </div>
            </div>

            <div className="mb-4">
                <h3 className="text-slate-400 text-sm font-medium mb-1">Tesla Model 3</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white tracking-tight">
                        {Math.round(ev.batteryLevel)}%
                    </span>
                    {ev.isCharging && (
                        <span className="text-xs text-emerald-400 font-bold animate-pulse">
                            +{(ev.power / 1000).toFixed(1)} kW
                        </span>
                    )}
                </div>
            </div>

            {/* Battery Bar */}
            <div className="w-full bg-slate-700/50 rounded-full h-3 mb-4 relative overflow-hidden">
                <div
                    className={`h-3 rounded-full transition-all duration-700 ${colorClass.split(' ')[1]}`}
                    style={{ width: `${ev.batteryLevel}%` }}
                />
            </div>

            {/* Controls */}
            <button
                onClick={toggleEVCharging}
                disabled={ev.batteryLevel >= ev.targetLevel}
                className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 font-medium transition-all ${ev.isCharging
                        ? 'bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20'
                    } ${ev.batteryLevel >= ev.targetLevel ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {ev.isCharging ? (
                    <>
                        <Plug size={18} /> Stop Charging
                    </>
                ) : (
                    <>
                        <Zap size={18} /> Start Charging
                    </>
                )}
            </button>
        </div>
    );
}
