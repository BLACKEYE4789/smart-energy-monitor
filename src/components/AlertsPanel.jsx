import React from 'react';
import { AlertTriangle, Lightbulb, Zap, Thermometer, Clock, Power } from 'lucide-react';

const defaultTips = [
    { icon: Thermometer, message: 'Set AC to 24°C — saves up to 24% energy vs 20°C', tag: 'HVAC' },
    { icon: Lightbulb, message: 'Switch to LED bulbs — uses 75% less energy', tag: 'Lighting' },
    { icon: Clock, message: 'Avoid peak hours (6–9 PM) — rates are highest', tag: 'Scheduling' },
];

export default function AlertsPanel({ alerts = [], suggestions = [] }) {

    const aiTips = suggestions.map(s => ({ icon: Zap, message: s.message, tag: 'AI' }));
    const allTips = [...aiTips, ...defaultTips];

    return (
        <div className="h-full flex flex-col gap-6">

            {/* Active Alerts Section */}
            <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex items-center justify-between">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                        <AlertTriangle className="text-rose-400" size={18} />
                        Active Alerts
                    </h3>
                    {alerts.length > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold animate-pulse">
                            {alerts.length} Active
                        </span>
                    )}
                </div>

                <div className="p-4 space-y-3">
                    {alerts.length === 0 ? (
                        <div className="text-center py-6 text-slate-500 text-sm">
                            <span className="inline-block p-2 rounded-full bg-emerald-500/10 mb-2">✓</span>
                            <p>No active alerts. System stable.</p>
                        </div>
                    ) : (
                        alerts.map((alert, idx) => (
                            <div key={idx} className={`p-3 rounded-lg border-l-4 ${alert.type === 'critical' ? 'bg-rose-500/10 border-rose-500 text-rose-200' : 'bg-amber-500/10 border-amber-500 text-amber-200'
                                }`}>
                                <p className="text-sm font-medium">{alert.message}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Optimization Tips Section */}
            <div className="bg-[#1e293b] rounded-xl border border-slate-700/50 overflow-hidden flex flex-col flex-1">
                <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex items-center justify-between">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                        <Lightbulb className="text-sky-400" size={18} />
                        Optimization Tips
                    </h3>
                    <span className="text-xs text-slate-500 font-medium">{allTips.length} tips</span>
                </div>

                <div className="p-4 space-y-2.5 overflow-y-auto custom-scrollbar">
                    {allTips.map((tip, idx) => (
                        <div key={idx} className={`p-3 rounded-lg border transition-colors ${tip.tag === 'AI' ? 'bg-amber-500/10 border-amber-500/30' : 'bg-sky-500/5 border-sky-500/10'}`}>
                            <div className="flex gap-3">
                                <div className="mt-0.5 shrink-0">
                                    <tip.icon size={16} className={tip.tag === 'AI' ? 'text-amber-400' : 'text-sky-400'} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-slate-200">{tip.message}</p>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wide mt-1.5 inline-block ${tip.tag === 'AI' ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-700/50 text-slate-400'}`}>
                                        {tip.tag}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}


