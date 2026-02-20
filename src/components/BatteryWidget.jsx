import React from 'react';
import { useEnergy } from '../context/EnergyContext';
import { BatteryCharging, BatteryFull, Battery, Zap } from 'lucide-react';

export default function BatteryWidget() {
    const { homeBattery, setHomeBattery } = useEnergy();

    const chargePercent = Math.round((homeBattery.charge / homeBattery.capacity) * 100);

    const getStatusColor = () => {
        if (chargePercent > 60) return 'text-emerald-400';
        if (chargePercent > 25) return 'text-amber-400';
        return 'text-red-400';
    };

    const getBarColor = () => {
        if (chargePercent > 60) return 'bg-emerald-500';
        if (chargePercent > 25) return 'bg-amber-500';
        return 'bg-red-500';
    };

    const getFlow = () => {
        if (homeBattery.isCharging) return { label: 'Charging from Solar', icon: <BatteryCharging size={16} className="text-emerald-400 animate-pulse" />, color: 'text-emerald-400' };
        if (homeBattery.isDischarging) return { label: 'Powering Home', icon: <Zap size={16} className="text-amber-400 animate-pulse" />, color: 'text-amber-400' };
        return { label: 'Standby', icon: <Battery size={16} className="text-slate-400" />, color: 'text-slate-400' };
    };

    const flow = getFlow();

    return (
        <div className="glass-card p-4 rounded-xl border border-slate-700/50">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Home Battery</p>
                    <p className="text-2xl font-bold text-white mt-1 font-display">
                        {chargePercent}<span className="text-lg text-slate-400">%</span>
                    </p>
                    <p className={`text-xs mt-0.5 ${getStatusColor()}`}>
                        {(homeBattery.charge / 1000).toFixed(1)} / {(homeBattery.capacity / 1000).toFixed(1)} kWh
                    </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                    <BatteryFull size={28} className={getStatusColor()} />
                    <div className={`flex items-center gap-1 text-xs ${flow.color}`}>
                        {flow.icon}
                        <span>{flow.label}</span>
                    </div>
                </div>
            </div>

            {/* Charge bar */}
            <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-1000 ${getBarColor()} ${homeBattery.isCharging ? 'animate-pulse' : ''}`}
                    style={{ width: `${chargePercent}%` }}
                />
            </div>

            {/* Toggle enabled */}
            <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-slate-500">Auto charge/discharge</span>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={homeBattery.enabled}
                        onChange={e => setHomeBattery(prev => ({ ...prev, enabled: e.target.checked }))}
                    />
                    <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500" />
                </label>
            </div>
        </div>
    );
}
