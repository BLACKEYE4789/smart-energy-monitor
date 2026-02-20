import React from 'react';
import { Doughnut } from 'react-chartjs-2';

export default function EnergyIntensityWidget({ currentLoad }) {
    const intensity = Math.min(currentLoad / 50, 100); // Normalize to 0-100 scale

    const data = {
        labels: ['Intensity', 'Remaining'],
        datasets: [
            {
                data: [intensity, 100 - intensity],
                backgroundColor: [
                    '#00ff9d',
                    '#1a1f4d' // invisible/bg color
                ],
                borderWidth: 0,
                circumference: 240,
                rotation: 240,
                cutout: '85%',
                borderRadius: 20,
            },
        ],
    };

    const options = {
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
    };

    return (
        <div className="bg-[#1a1f4d] rounded-2xl p-6 h-full border border-[#2d2d6d] flex flex-col items-center relative overflow-hidden">
            <h3 className="w-full text-left text-[#a9a9c2] font-semibold text-sm tracking-wide uppercase mb-2">Energy Intensity</h3>

            <div className="relative w-40 h-40 mt-4">
                <Doughnut data={data} options={options} />
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
                    <span className="text-4xl font-bold text-white">{Math.round(intensity)}</span>
                    <span className="text-xs text-[#a9a9c2] uppercase">kWh/Sqft</span>
                </div>
            </div>
        </div>
    );
}
