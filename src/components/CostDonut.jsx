import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CostDonut({ totalCost }) {
    const data = {
        labels: ['Electricity', 'Gas'],
        datasets: [
            {
                data: [totalCost, totalCost * 0.4], // Mock Gas as 40% of electricity
                backgroundColor: [
                    '#00f2ff', // Cyan
                    '#ffe600', // Yellow
                ],
                borderColor: '#1a1f4d', // Match card bg
                borderWidth: 4,
                hoverOffset: 4,
            },
        ],
    };

    const options = {
        cutout: '70%',
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    color: '#fff',
                    usePointStyle: true,
                    pointStyle: 'rectRounded',
                    font: { size: 10 }
                }
            }
        }
    };

    return (
        <div className="relative h-48 w-full flex items-center justify-center">
            <Doughnut data={data} options={options} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pr-12">
                <span className="text-slate-400 text-xs font-semibold uppercase">Total</span>
                <span className="text-white text-2xl font-bold">₹{Math.round(totalCost)}</span>
            </div>
        </div>
    );
}
