import React from 'react';
import { Sparkles, Trophy, Zap } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';

export default function CoachWidget() {
    const { coach } = useEnergy();

    return (
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl p-6 relative overflow-hidden shadow-lg border border-white/10 group hover:shadow-2xl transition-all duration-300">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <Sparkles size={100} />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                    <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
                        <Sparkles size={16} className="text-white" />
                    </div>
                    <span className="text-xs font-bold text-white/80 uppercase tracking-wider">Your Personal Energy Coach</span>
                </div>

                <div className="min-h-[3rem] flex items-center">
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                        "{coach.messages[0]}"
                    </h3>
                </div>

                <p className="text-indigo-100 text-sm mb-4 opacity-80">
                    AI-driven insights to optimize your consumption and reduce your carbon footprint.
                </p>

                <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md rounded-lg px-3 py-2 border border-white/5">
                        <Trophy size={16} className="text-amber-400" />
                        <span className="text-sm text-white font-bold">{coach.streak} Day Streak</span>
                    </div>
                    <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md rounded-lg px-3 py-2 border border-white/5">
                        <Zap size={16} className="text-cyan-400" />
                        <span className="text-sm text-white font-bold">{coach.score}/100 Health Score</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
