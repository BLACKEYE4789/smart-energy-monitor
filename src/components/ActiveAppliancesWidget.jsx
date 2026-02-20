import React from 'react';
import { Power, Zap } from 'lucide-react';

export default function ActiveAppliancesWidget({ appliances, toggleAppliance }) {
    // Mock max power for progress bar calculation
    const MAX_POWER = 2000;

    return (
        <div className="bg-[#1a1f4d] rounded-2xl p-6 h-full border border-[#2d2d6d]">
            <h3 className="text-[#a9a9c2] font-semibold mb-4 text-sm tracking-wide uppercase">Active Appliances</h3>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {appliances.map(app => (
                    <div key={app.id} className="group">
                        <div className="flex justify-between items-center mb-1">
                            <span className={`text-sm font-medium ${app.isOn ? 'text-white' : 'text-[#5555aa]'}`}>
                                {app.name}
                            </span>
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-[#a9a9c2] font-mono">
                                    {app.isOn ? `${app.power} W` : 'OFF'}
                                </span>
                                {/* Toggle Switch */}
                                <button
                                    onClick={() => toggleAppliance(app.id)}
                                    className={`w-10 h-5 rounded-full relative transition-colors duration-300 focus:outline-none ${app.isOn ? 'bg-[#00f2ff]' : 'bg-[#333366]'
                                        }`}
                                >
                                    <div className={`w-3 h-3 bg-white rounded-full absolute top-1 transition-all duration-300 ${app.isOn ? 'left-6 shadow-md' : 'left-1'
                                        }`} />
                                </button>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-2 w-full bg-[#0b0b1f] rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${app.isOn ? 'bg-gradient-to-r from-[#b537f2] to-[#ff4d6d]' : 'bg-transparent'
                                    }`}
                                style={{ width: `${Math.min((app.power / MAX_POWER) * 100, 100)}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
