import React, { useRef, useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

function AnimatedNumber({ value, decimals = 0 }) {
    const [display, setDisplay] = useState(parseFloat(value) || 0);
    const rafRef = useRef(null);
    const currentRef = useRef(parseFloat(value) || 0);

    useEffect(() => {
        const target = parseFloat(value) || 0;
        const start = currentRef.current;
        const diff = target - start;

        // If the change is tiny, just snap to avoid jitter
        if (Math.abs(diff) < 0.001) {
            currentRef.current = target;
            setDisplay(target);
            return;
        }

        const duration = 400; // ms
        const startTime = performance.now();

        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = start + diff * eased;
            currentRef.current = current;
            setDisplay(current);

            if (progress < 1) {
                rafRef.current = requestAnimationFrame(animate);
            } else {
                currentRef.current = target;
                setDisplay(target);
            }
        };

        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(animate);

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [value]);

    const formatted = display.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return <>{formatted}</>;
}

export default function StatsCard({ title, value, unit, icon: Icon, colorClass = 'text-sky-400', trend, trendValue }) {
    const isPositive = trend === 'up';
    const safeValue = (value === undefined || value === null) ? 0 : value;
    const numericValue = parseFloat(safeValue) || 0;
    const decimals = safeValue.toString().includes('.') ? (safeValue.toString().split('.')[1]?.length || 1) : 0;

    return (
        <div className="bg-[#1e293b] rounded-xl p-5 border border-slate-700/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            {/* Top Border Accent */}
            <div className={`absolute top-0 left-0 w-full h-1 ${(colorClass || 'text-sky-400').replace('text-', 'bg-')}`} />

            <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-slate-800/50 ${colorClass}`}>
                    <Icon size={24} />
                </div>
                {trend && (
                    <div className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                        {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        <span className="ml-1">{trendValue}</span>
                    </div>
                )}
            </div>

            <div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-white tracking-tight">
                        <AnimatedNumber value={numericValue} decimals={decimals} />
                    </span>
                    <span className="text-sm text-slate-500 font-medium">{unit}</span>
                </div>
            </div>
        </div>
    );
}
