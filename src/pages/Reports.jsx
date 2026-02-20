import React, { useRef, useMemo } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, TrendingUp, TrendingDown, Award, Zap } from 'lucide-react';
import { useEnergy } from '../context/EnergyContext';
import toast from 'react-hot-toast';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    PointElement,
    LineElement,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { format } from 'date-fns';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    PointElement,
    LineElement
);

const getDoughnutOptions = (isMobile) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: isMobile ? 'bottom' : 'right',
            labels: { color: '#94a3b8', font: { size: 11 }, padding: 12, usePointStyle: true, pointStyleWidth: 8 },
        },
        tooltip: {
            callbacks: {
                label: (ctx) => ` ${ctx.label}: ${ctx.raw.toFixed(4)} kWh (${ctx.parsed}%)`,
            },
        },
    },
    cutout: '65%',
});

export default function Reports() {
    const reportRef = useRef();
    const { stats, history, appliances, coach, budget } = useEnergy();
    const [isMobile, setIsMobile] = React.useState(window.innerWidth < 640);

    React.useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 640);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // --- Dynamic Data Preparation ---

    // 1. Appliance Breakdown & Top 3
    const sortedAppliances = [...appliances].sort((a, b) => (b.consumption || 0) - (a.consumption || 0));
    const top3 = sortedAppliances.slice(0, 3);

    const applianceData = useMemo(() => {
        const labels = appliances.map(a => a.name);
        const data = appliances.map(a => a.consumption || 0);

        return {
            labels,
            datasets: [{
                data,
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',   // Red
                    'rgba(14, 165, 233, 0.8)',  // Sky
                    'rgba(168, 85, 247, 0.8)',  // Purple
                    'rgba(250, 204, 21, 0.8)',  // Yellow
                    'rgba(16, 185, 129, 0.8)',  // Emerald
                    'rgba(251, 146, 60, 0.8)',  // Orange
                    'rgba(236, 72, 153, 0.8)',  // Pink
                ],
                borderWidth: 0,
            }],
        };
    }, [appliances]);

    // 2. Session History
    const historyData = useMemo(() => {
        const recentHistory = history.slice(-30);
        return {
            labels: recentHistory.map(h => format(new Date(h.time), 'HH:mm')),
            datasets: [
                {
                    label: 'Net Grid Load (W)',
                    data: recentHistory.map(h => h.grid),
                    backgroundColor: 'rgba(239, 68, 68, 0.2)', // Red tint for grid
                    borderColor: 'rgb(239, 68, 68)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                },
                {
                    label: 'Solar Gen (W)',
                    data: recentHistory.map(h => h.solar),
                    backgroundColor: 'rgba(245, 158, 11, 0.2)', // Amber tint for solar
                    borderColor: 'rgb(245, 158, 11)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                },
            ],
        };
    }, [history]);

    const historyOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { labels: { color: '#94a3b8', font: { size: 12 } } },
            tooltip: { mode: 'index', intersect: false },
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
            y: { grid: { color: '#334155', borderDash: [5, 5] }, ticks: { color: '#94a3b8' }, min: 0 },
        },
    };

    // Cost Trend Data (Mock for "Monthly" Comparison)
    const costTrendData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4 (Current)'],
        datasets: [{
            label: 'Weekly Cost (₹)',
            data: [850, 920, 780, stats.totalCost * 20], // Projected for demo
            backgroundColor: 'rgba(16, 185, 129, 0.5)',
            borderColor: 'rgb(16, 185, 129)',
            borderWidth: 2,
            borderRadius: 5,
        }]
    };

    const handleDownloadPDF = async () => {
        const toastId = toast.loading('Generating PDF report...');
        try {
            const canvas = await html2canvas(reportRef.current, {
                scale: 2,
                backgroundColor: '#0f172a',
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save('energy-report.pdf');
            toast.success('Report downloaded!', { id: toastId });
        } catch (error) {
            console.error('PDF Error:', error);
            toast.error('Failed to generate PDF.', { id: toastId });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold font-display text-white">Monthly Analysis</h2>
                <button
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-sky-500/20"
                >
                    <Download size={18} />
                    Export PDF
                </button>
            </div>

            <div ref={reportRef} className="card p-4 sm:p-8 bg-[#1e293b] text-white space-y-8 relative overflow-hidden">
                {/* PDF Header Decor */}
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                    <Award size={200} />
                </div>

                {/* Header */}
                <div className="border-b border-slate-700 pb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div>
                        <h1 className="text-3xl font-bold font-display text-sky-400">SmartEnergy Report</h1>
                        <p className="text-slate-400 text-sm">Comprehensive Home Energy Health Analysis</p>
                    </div>
                    <div className="sm:text-right">
                        <p className="text-lg font-bold">February 2026</p>
                        <p className="text-sm text-slate-400">Generated: {format(new Date(), 'dd MMM yyyy')}</p>
                    </div>
                </div>

                {/* Energy Health Score */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 flex flex-col sm:flex-row items-center gap-8">
                    <div className="text-center sm:text-left flex-1">
                        <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-center sm:justify-start gap-2">
                            <Award className="text-amber-400" /> Energy Health Score
                        </h3>
                        <p className="text-slate-400 text-sm mb-4">
                            Based on efficiency, solar utilization, and budget adherence.
                        </p>
                        <div className="flex items-baseline gap-2 justify-center sm:justify-start">
                            <span className="text-5xl font-bold text-emerald-400">{coach.score}</span>
                            <span className="text-xl text-slate-500">/ 100</span>
                        </div>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-4 w-full sm:w-auto">
                        <div className="p-3 bg-black/20 rounded-lg">
                            <p className="text-xs text-slate-500">Projected Savings</p>
                            <p className="text-lg font-bold text-emerald-400">₹120</p>
                        </div>
                        <div className="p-3 bg-black/20 rounded-lg">
                            <p className="text-xs text-slate-500">Carbon Saved</p>
                            <p className="text-lg font-bold text-emerald-400">{stats.carbonFootprint.toFixed(1)}kg</p>
                        </div>
                    </div>
                </div>

                {/* Top Consumers */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Top Energy Consumers</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {top3.map((app, i) => (
                            <div key={app.id} className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/30 flex items-center gap-3">
                                <div className="text-2xl font-bold text-slate-600">#{i + 1}</div>
                                <div>
                                    <p className="font-medium text-white">{app.name}</p>
                                    <p className="text-sm text-slate-400">{app.consumption?.toFixed(2) || 0} kWh</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Comparative Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Session Grid vs Solar */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Grid vs Solar Trend</h3>
                        <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                            <Line data={historyData} options={historyOptions} />
                        </div>
                    </div>

                    {/* Cost Trend */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Weekly Cost Analysis</h3>
                        <div className="h-64 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                            <Bar
                                data={costTrendData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: {
                                        y: { grid: { color: '#334155', borderDash: [5, 5] }, ticks: { color: '#94a3b8' } },
                                        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Appliance Breakdown Doughnut */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Consumption by Appliance</h3>
                    <div className="h-64 sm:h-56 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
                        {appliances.some(a => (a.consumption || 0) > 0) ? (
                            <Doughnut data={applianceData} options={getDoughnutOptions(isMobile)} />
                        ) : (
                            <div className="h-full flex items-center justify-center text-slate-500">
                                No significant data yet.
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <p className="text-xs text-center text-slate-500 pt-8 border-t border-slate-700">
                    Generated by SmartEnergy AI • Helping you save money and the planet.
                </p>
            </div>
        </div>
    );
}
