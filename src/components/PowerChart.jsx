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

export default function PowerChart({ history }) {
    const data = {
        labels: history.map(h => h.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })),
        datasets: [
            {
                label: 'Power Consumption (W)',
                data: history.map(h => h.load),
                fill: true,
                borderColor: 'rgb(14, 165, 233)', // Sky 500
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                mode: 'index',
                intersect: false,
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: {
                    color: '#94a3b8',
                    maxTicksLimit: 6,
                },
            },
            y: {
                grid: {
                    color: '#334155',
                    borderDash: [5, 5],
                },
                ticks: {
                    color: '#94a3b8',
                },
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
        <div className="h-full w-full min-h-[300px]">
            <Line options={options} data={data} />
        </div>
    );
}
