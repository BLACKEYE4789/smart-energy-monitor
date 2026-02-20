import React from 'react';

export default function CostComparisonWidget() {
    return (
        <div className="bg-[#1a1f4d] rounded-2xl p-6 h-full border border-[#2d2d6d] flex flex-col items-center justify-center">
            <h3 className="w-full text-left text-[#a9a9c2] font-semibold text-sm tracking-wide uppercase mb-6">Change in Cost</h3>

            <div className="flex items-end gap-8 h-32">
                {/* Bar 1 */}
                <div className="flex flex-col items-center gap-2">
                    <span className="text-sm text-[#a9a9c2] font-mono">₹203</span>
                    <div className="w-12 bg-[#00f2ff]/30 rounded-t-lg h-20 relative overflow-hidden group">
                        <div className="absolute bottom-0 w-full bg-[#00f2ff] h-0 group-hover:h-full transition-all duration-700 h-[80%]" />
                    </div>
                    <span className="text-xs text-white uppercase tracking-wider">May</span>
                </div>

                {/* Bar 2 */}
                <div className="flex flex-col items-center gap-2">
                    <span className="text-sm text-white font-bold font-mono">₹214</span>
                    <div className="w-12 bg-[#00ff9d]/30 rounded-t-lg h-28 relative overflow-hidden">
                        <div className="absolute bottom-0 w-full bg-[#00ff9d] h-full" />
                    </div>
                    <span className="text-xs text-white uppercase tracking-wider">Jun</span>
                </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-[#ff4d6d]">
                <span className="text-2xl">▲</span>
                <div>
                    <span className="text-xl font-bold">5.42%</span>
                    <p className="text-[10px] text-[#a9a9c2] uppercase tracking-wide">Increase in cost</p>
                </div>
            </div>
        </div>
    );
}
