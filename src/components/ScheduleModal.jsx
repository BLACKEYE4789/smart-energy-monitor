import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Clock, Calendar, Repeat, Timer } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';
import { addMinutes, format } from 'date-fns';
import toast from 'react-hot-toast';

export default function ScheduleModal({ isOpen, onClose, onSave, applianceName }) {
    const { time } = useEnergy();

    // Form State
    const [startTime, setStartTime] = useState('');
    const [duration, setDuration] = useState(60);
    const [repeat, setRepeat] = useState(true);

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) {
            // Default to current simulation time + 15 mins (rounded to nearest 5 ideally, but just +15 is fine)
            // ensuring we don't pick a past time if we can avoid it, but simple +15 is good.
            const defaultTime = addMinutes(time, 15);
            setStartTime(format(defaultTime, 'HH:mm'));
            setDuration(60);
            setRepeat(true);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        const [h, m] = startTime.split(':').map(Number);
        const startTotal = h * 60 + m;
        const currentTotal = time.getHours() * 60 + time.getMinutes();

        if (!repeat && startTotal < currentTotal) {
            toast.error("Cannot schedule in the past!");
            return;
        }

        onSave({ startTime, duration, repeat });
        onClose();
    };

    const durationPresets = [
        { label: '30m', value: 30 },
        { label: '1h', value: 60 },
        { label: '2h', value: 120 },
        { label: '4h', value: 240 },
        { label: '8h', value: 480 },
    ];

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-slate-800 border border-slate-700 rounded-xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="px-6 py-4 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Calendar size={18} className="text-sky-400" />
                        Schedule {applianceName}
                    </h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Start Time */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Start Time (24h)</label>
                        <div className="relative">
                            <input
                                type="time"
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-600 rounded-lg py-3 px-4 text-white text-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all"
                                required
                            />
                            <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={20} />
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                            Current Sim Time: <span className="text-sky-400 font-mono">{format(time, 'HH:mm')}</span>
                        </p>
                    </div>

                    {/* Duration */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-medium text-slate-300">Duration</label>
                            <span className="text-sky-400 font-bold text-sm">{duration} min</span>
                        </div>

                        {/* Presets */}
                        <div className="flex flex-wrap gap-2 mb-3">
                            {durationPresets.map(preset => (
                                <button
                                    key={preset.value}
                                    type="button"
                                    onClick={() => setDuration(preset.value)}
                                    className={`px-3 py-1 rounded text-xs font-semibold border transition-all ${duration === preset.value
                                        ? 'bg-sky-500 text-white border-sky-500'
                                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500'
                                        }`}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>

                        <input
                            type="range"
                            min="15"
                            max="720"
                            step="15"
                            value={duration}
                            onChange={(e) => setDuration(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
                        />
                    </div>

                    {/* Repeat Toggle */}
                    <div className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-slate-700/50">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${repeat ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-700 text-slate-500'}`}>
                                <Repeat size={18} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">Repeat Daily</p>
                                <p className="text-xs text-slate-500">Run this schedule every day</p>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={repeat}
                                onChange={e => setRepeat(e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                        </label>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-lg font-bold shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02]"
                        >
                            Set Schedule
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}
