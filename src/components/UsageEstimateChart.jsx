import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

export default function UsageEstimateChart({ history }) {
    const data = {
        // Generate some mock future labels if needed, or just use history
        labels: history.map(h => h.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
        datasets: [
            {
                label: 'Predicted',
                data: history.map(h => h.value * 1.5), // Mock prediction
                fill: true,
                borderColor: 'rgba(255, 255, 255, 0.1)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderWidth: 1,
                pointRadius: 0,
                tension: 0.4,
            },
            {
                label: 'Actual',
                data: history.map(h => h.value),
                fill: true,
                borderColor: '#ff4d6d',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 200);
                    gradient.addColorStop(0, 'rgba(255, 77, 109, 0.5)');
                    gradient.addColorStop(1, 'rgba(255, 77, 109, 0.0)');
                    return gradient;
                },
                borderWidth: 3,
                pointRadius: 3,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#ff4d6d',
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { mode: 'index', intersect: false },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#5555aa', maxTicksLimit: 5 },
            },
            y: {
                grid: { color: '#2d2d6d', borderDash: [4, 4] },
                ticks: { color: '#5555aa' },
                min: 0,
            },
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false,
        },
    };

    return (
        <div className="bg-[#1a1f4d] rounded-2xl p-6 h-full border border-[#2d2d6d] flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-[#a9a9c2] font-semibold text-sm tracking-wide uppercase">Usage Estimate</h3>
                    <p className="text-white text-2xl font-bold mt-1">439 <span className="text-sm font-normal text-[#a9a9c2]">kWh</span></p>
                </div>
            </div>
            <div className="flex-1 min-h-[200px]">
                <Line options={options} data={data} />
            </div>
        </div>
    );
}
