import React from 'react';

export default function CarbonWidget({ carbon }) {
    const maxCarbon = 200; // Mock target
    const percentage = Math.min((carbon / maxCarbon) * 100, 100);

    return (
        <div className="bg-[#1a1f4d] rounded-2xl p-6 h-full border border-[#2d2d6d] flex flex-col justify-between">
            <h3 className="text-[#a9a9c2] font-semibold text-sm tracking-wide uppercase">Carbon Footprint</h3>

            <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between text-xs text-[#a9a9c2] mb-2 uppercase tracking-wider">
                    <span>Till Date</span>
                    <span>Predicted</span>
                </div>

                {/* Custom Progress Bar */}
                <div className="h-4 bg-[#0b0b1f] rounded-full relative overflow-hidden">
                    <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#ffe600] to-[#ff4d6d] rounded-full transition-all duration-700"
                        style={{ width: `${percentage}%` }}
                    />
                    {/* Target Marker */}
                    <div className="absolute top-0 right-0 h-full w-1 bg-[#5555aa]" title="Goal" />
                </div>

                <div className="flex justify-between text-sm text-white font-bold mt-2 font-mono">
                    <span>{carbon.toFixed(1)} kg CO2</span>
                    <span>{maxCarbon} kg CO2</span>
                </div>
            </div>

            <div className="mt-4">
                <h4 className="text-xs text-white mb-2">Green Energy Generated</h4>
                <div className="h-2 bg-[#0b0b1f] rounded-full overflow-hidden">
                    <div className="h-full w-[30%] bg-[#00ff9d]" />
                </div>
            </div>
        </div>
    );
}
