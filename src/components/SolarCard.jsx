import React from 'react';
import { Sun, Cloud, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';

export default function SolarCard() {
    const { stats, solar } = useEnergy();
    const { solarGeneration, netGridLoad } = stats;

    // Calculate Self-Sufficiency %
    // If Load is covered by Solar. 
    // Total Load = NetGrid + Solar (roughly)
    const totalLoad = stats.currentLoad;
    const sufficiency = totalLoad > 0 ? Math.min(100, (solarGeneration / totalLoad) * 100) : 100;

    const isExporting = solarGeneration > totalLoad;

    return (
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-600/10 rounded-xl p-5 border border-amber-500/20 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                    <Sun size={24} className={solarGeneration > 0 ? "animate-pulse" : ""} />
                </div>
                {solarGeneration > 0 && (
                    <div className="text-xs font-bold px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center">
                        <Zap size={12} className="mr-1" />
                        Generating
                    </div>
                )}
            </div>

            <div className="mb-4">
                <h3 className="text-slate-400 text-sm font-medium mb-1">Solar Production</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-white tracking-tight">
                        {Math.round(solarGeneration)}
                    </span>
                    <span className="text-sm text-slate-500 font-medium">W</span>
                </div>
            </div>

            {/* Grid Status */}
            <div className="flex items-center justify-between text-sm glass-panel p-3 rounded-lg bg-black/20">
                <div className="flex items-center gap-2">
                    {isExporting ? (
                        <ArrowUpRight size={16} className="text-emerald-400" />
                    ) : (
                        <ArrowDownRight size={16} className="text-rose-400" />
                    )}
                    <span className="text-slate-300">
                        {isExporting ? 'Exporting to Grid' : 'Drawing from Grid'}
                    </span>
                </div>
                <span className={`font-mono font-bold ${isExporting ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {Math.abs(isExporting ? solarGeneration - totalLoad : netGridLoad).toFixed(0)} W
                </span>
            </div>

            {/* Efficiency Bar */}
            <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Solar Coverage</span>
                    <span>{Math.round(sufficiency)}%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                    <div
                        className="bg-amber-500 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${sufficiency}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
