import React from 'react';
import { useEnergy } from '../context/EnergyContext';
import { useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import { Play, Pause, FastForward, RotateCcw, Wifi, WifiOff } from 'lucide-react';

const pageTitles = {
    '/': 'Dashboard',
    '/reports': 'Reports',
    '/grid': 'Grid Status',
    '/sustainability': 'Sustainability',
    '/settings': 'Settings',
};

export default function Header() {
    const { time, isPlaying, setIsPlaying, speedMultiplier, setSpeedMultiplier, resetSimulation, isOffline, setIsOffline } = useEnergy();
    const location = useLocation();
    const pageTitle = pageTitles[location.pathname] || 'Dashboard';

    return (
        <header className="h-14 lg:h-16 flex items-center justify-between px-4 pl-14 lg:pl-6 lg:px-8 border-b border-slate-700/50 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-10">

            {/* Title & Time */}
            <div className="flex items-center gap-3 lg:gap-6 min-w-0">
                <div>
                    <h2 className="text-base lg:text-lg font-semibold text-slate-100 font-display">{pageTitle}</h2>
                </div>
                <div className="hidden md:block h-6 w-px bg-slate-700" />
                <div className="hidden md:flex flex-col">
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wide">Simulation Time</span>
                    <span className="text-sm font-mono text-sky-400">
                        {format(time, 'EEE, MMM dd • HH:mm')}
                    </span>
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 bg-slate-800/50 p-1 lg:p-1.5 rounded-lg border border-slate-700/50 shrink-0">
                {/* Play/Pause */}
                <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`p-1.5 lg:p-2 rounded-md transition-colors ${isPlaying ? 'text-amber-400 hover:bg-amber-400/10' : 'text-emerald-400 hover:bg-emerald-400/10'}`}
                    title={isPlaying ? "Pause Simulation" : "Resume Simulation"}
                >
                    {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>

                <div className="w-px h-4 bg-slate-700 hidden sm:block" />

                {/* Speed Controls — hide some on mobile */}
                <div className="flex gap-0.5 sm:gap-1">
                    {[1, 5, 10, 60].map(speed => (
                        <button
                            key={speed}
                            onClick={() => setSpeedMultiplier(speed)}
                            className={`px-1.5 sm:px-2 py-1 text-[10px] sm:text-xs font-bold rounded transition-all ${speedMultiplier === speed
                                ? 'bg-sky-500 text-white shadow-sm'
                                : 'text-slate-400 hover:text-white hover:bg-slate-700'
                                }`}
                        >
                            {speed === 60 ? 'MAX' : `${speed}x`}
                        </button>
                    ))}
                </div>

                <div className="w-px h-4 bg-slate-700 hidden sm:block" />

                <div className="w-px h-4 bg-slate-700 hidden sm:block" />

                {/* Reset */}
                <button
                    onClick={resetSimulation}
                    className="p-1.5 lg:p-2 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                    title="Reset Simulation"
                >
                    <RotateCcw size={16} />
                </button>

                <div className="w-px h-4 bg-slate-700" />

                {/* Online/Offline Toggle */}
                <button
                    onClick={() => setIsOffline(!isOffline)}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-all border ${isOffline
                        ? 'bg-red-400/10 border-red-400/50 text-red-400'
                        : 'bg-emerald-400/10 border-emerald-400/50 text-emerald-400'
                        }`}
                    title={isOffline ? "Connect to Grid" : "Go to Island Mode (Offline)"}
                >
                    {isOffline ? <WifiOff size={14} /> : <Wifi size={14} />}
                    <span className="text-[10px] font-bold uppercase hidden sm:inline">
                        {isOffline ? 'Offline' : 'Online'}
                    </span>
                </button>
            </div>

        </header>
    );
}
