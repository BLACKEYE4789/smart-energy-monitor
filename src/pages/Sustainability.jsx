import React from 'react';
import { useEnergy } from '../context/EnergyContext';
import { Leaf, TreePine, Droplets, Wind, Sun, TrendingDown, Car, Award, Zap } from 'lucide-react';

export default function Sustainability() {
    const { stats, solar, setSolar } = useEnergy();

    const carbonSaved = stats.carbonFootprint; // This is actually carbon EMITTED in the context logic
    // Wait, let's check EnergyContext.
    // carbonFootprint = gridUsage * 0.82. This is total emitted.
    // treesSaved = (SolarGen * 0.82) / 10.
    // carKmEquivalent = (SolarGen * 0.82) / 0.12.

    // We should show "Carbon Footprint" (Bad) vs "Carbon Avoided" (Good).
    // The previous implementation treated 'carbonFootprint' as 'Saved' in the display?
    // "Carbon Saved ... {stats.carbonFootprint}" -> This was likely a mistake in previous Reports.jsx logic if stats.carbonFootprint is emitted.
    // In EnergyContext: newCarbon = prev.carbonFootprint + (energyIncrement * 0.82); -> This is EMITTED.
    // savedCarbonIncrement = (solarIncrement * 0.82); -> This is SAVED.
    // stats.treesSaved accumulates the saved part.

    // So:
    // Emitted = stats.carbonFootprint
    // Avoided = stats.treesSaved * 10 (reverse the math) approx.

    const carbonEmitted = stats.carbonFootprint || 0;
    const carbonAvoided = (stats.treesSaved || 0) * 10;

    const treesPlanted = stats.treesSaved || 0;
    const carKmSaved = stats.carKmEquivalent || 0;

    const metrics = [
        {
            icon: Leaf,
            title: 'Carbon Emitted',
            value: `${carbonEmitted.toFixed(2)} kg`,
            subtitle: 'From Grid Usage',
            color: 'rose',
        },
        {
            icon: TreePine,
            title: 'Trees Planted',
            value: treesPlanted.toFixed(1),
            subtitle: 'Equivalent Offset',
            color: 'emerald',
        },
        {
            icon: Car,
            title: 'Car Travel Saved',
            value: `${carKmSaved.toFixed(1)} km`,
            subtitle: 'Equivalent Emissions Avoided',
            color: 'sky',
        },
        {
            icon: Wind,
            title: 'Carbon Avoided',
            value: `${carbonAvoided.toFixed(2)} kg`,
            subtitle: 'Thanks to Solar',
            color: 'amber',
        },
    ];

    const colorMap = {
        emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', icon: 'text-emerald-400' },
        green: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', icon: 'text-green-400' },
        sky: { bg: 'bg-sky-500/10', border: 'border-sky-500/30', text: 'text-sky-400', icon: 'text-sky-400' },
        amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', icon: 'text-amber-400' },
        rose: { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', icon: 'text-rose-400' },
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold font-display text-white">Sustainability Impact</h2>
                <div className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    Values based on 0.82 kg CO₂/kWh
                </div>
            </div>

            {/* Impact Hero */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-xl p-6 sm:p-10 text-center relative overflow-hidden shadow-lg shadow-emerald-900/20">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                        <Award size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Net Zero Hero</h1>
                    <p className="text-emerald-100 max-w-lg mx-auto">
                        Your solar integration has offset the equivalent of driving a car for <span className="font-bold text-white">{carKmSaved.toFixed(1)} km</span>!
                    </p>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {metrics.map((m, idx) => {
                    const c = colorMap[m.color];
                    return (
                        <div key={idx} className={`card ${c.bg} border ${c.border} flex flex-col items-center text-center p-6 transition-transform hover:translate-y-[-2px]`}>
                            <div className="mb-3 p-3 rounded-full bg-black/10">
                                <m.icon size={28} className={c.icon} />
                            </div>
                            <p className="text-sm text-slate-400 mb-1">{m.title}</p>
                            <p className={`text-2xl font-bold ${c.text}`}>{m.value}</p>
                            <p className="text-xs text-slate-500 mt-1">{m.subtitle}</p>
                        </div>
                    );
                })}
            </div>

            {/* Solar Panel Control */}
            <div className="card p-6 border-amber-500/30">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className={`p-4 rounded-xl ${solar.enabled ? 'bg-amber-500/20' : 'bg-slate-700/50'}`}>
                            <Sun size={32} className={solar.enabled ? 'text-amber-400' : 'text-slate-500'} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">Solar Simulation</h3>
                            <p className="text-sm text-slate-400">
                                Capacity: {solar.capacity}W • Efficiency: {solar.efficiency}%
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSolar(prev => ({ ...prev, enabled: !prev.enabled }))}
                        className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${solar.enabled ? 'bg-amber-500' : 'bg-slate-600'}`}
                    >
                        <div className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${solar.enabled ? 'translate-x-8' : 'translate-x-0'}`} />
                    </button>
                </div>

                {solar.enabled && (
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-3 bg-slate-800/50 rounded-lg flex items-center justify-between px-4">
                            <span className="text-slate-400 text-sm">Status</span>
                            <span className="text-emerald-400 font-bold text-sm flex items-center gap-1"><Zap size={12} /> Active</span>
                        </div>
                        <div className="p-3 bg-slate-800/50 rounded-lg flex items-center justify-between px-4">
                            <span className="text-slate-400 text-sm">Output</span>
                            <span className="text-amber-400 font-bold text-sm">~{solar.capacity}W Peak</span>
                        </div>
                        <div className="p-3 bg-slate-800/50 rounded-lg flex items-center justify-between px-4">
                            <span className="text-slate-400 text-sm">ROI</span>
                            <span className="text-slate-300 font-bold text-sm">~4.2 Years</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Eco Tips */}
            <div className="card p-6">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Leaf size={20} className="text-emerald-400" /> Improvement Suggestions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                        'Shift EV charging to 11 AM - 3 PM for max solar usage',
                        'Install motion sensors for outdoor lighting',
                        'Maintain 24°C AC temperature',
                        'Upgrade refrigerator to 5-star efficiency',
                    ].map((tip, i) => (
                        <div key={i} className="flex gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-700/30 hover:border-emerald-500/30 transition-colors">
                            <div className="mt-0.5 bg-emerald-500/20 p-1 rounded-full h-fit">
                                <Award size={12} className="text-emerald-400" />
                            </div>
                            <p className="text-sm text-slate-300">{tip}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
