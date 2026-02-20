import React from 'react';
import { IndianRupee, PieChart, TrendingUp, AlertTriangle } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';

export default function BudgetWidget() {
    const { budget, stats } = useEnergy();

    // Percentage
    const percent = Math.min(100, (budget.spent / budget.limit) * 100);
    const isCrisis = percent > 90;
    const isWarning = percent > 75;

    let color = 'bg-emerald-500';
    let textColor = 'text-emerald-400';
    if (isWarning) { color = 'bg-amber-500'; textColor = 'text-amber-400'; }
    if (isCrisis) { color = 'bg-rose-500'; textColor = 'text-rose-400'; }

    // Projected spend (Standard projection: spent / days * 30, but we use simple extrapolation for now)
    // Just a mock projection for visual
    const projected = budget.spent * 1.2;

    return (
        <div className="bg-[#1e293b] rounded-xl p-5 border border-slate-700/50">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-white font-medium flex items-center gap-2">
                    <IndianRupee size={18} className="text-amber-400" />
                    Budget Tracker
                </h3>
                <span className="text-xs text-slate-500">Monthly Cap</span>
            </div>

            <div className="flex items-end justify-between mb-2">
                <div>
                    <span className="text-2xl font-bold text-white">₹{Math.round(budget.spent)}</span>
                    <span className="text-sm text-slate-500 ml-1">/ ₹{budget.limit}</span>
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded-full bg-slate-800 ${textColor}`}>
                    {Math.round(percent)}% Used
                </div>
            </div>

            <div className="w-full bg-slate-700/50 rounded-full h-2 mb-4 relative">
                <div
                    className={`h-2 rounded-full transition-all duration-500 ${color}`}
                    style={{ width: `${percent}%` }}
                />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-800/50 p-2 rounded-lg flex flex-col">
                    <span className="text-slate-500 mb-1">Remaining</span>
                    <span className="text-white font-mono font-bold">₹{Math.max(0, budget.limit - budget.spent).toFixed(0)}</span>
                </div>
                <div className="bg-slate-800/50 p-2 rounded-lg flex flex-col">
                    <span className="text-slate-500 mb-1">Projected</span>
                    <span className="text-white font-mono font-bold">~₹{Math.round(projected)}</span>
                </div>
            </div>

            {isCrisis && (
                <div className="mt-3 flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 p-2 rounded-lg">
                    <AlertTriangle size={14} />
                    <span>Over budget risk detected!</span>
                </div>
            )}
        </div>
    );
}
