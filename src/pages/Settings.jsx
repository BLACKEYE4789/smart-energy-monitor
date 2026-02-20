import React, { useState } from 'react';
import { useEnergy } from '../context/EnergyContext';
import { Settings as SettingsIcon, Save, Sun, RotateCcw, Bell, Palette } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Settings() {
    const {
        solar, setSolar,
        electricityRate, setElectricityRate,
        carbonIntensity, setCarbonIntensity,
        notifications, setNotifications,
        resetSimulation
    } = useEnergy();

    const handleSave = () => {
        toast.success('Settings saved successfully!');
    };

    const handleReset = () => {
        resetSimulation();
        toast.success('Simulation reset to defaults');
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <h2 className="text-2xl font-bold font-display text-white flex items-center gap-2">
                <SettingsIcon size={24} className="text-slate-400" /> System Settings
            </h2>

            {/* Energy Rates */}
            <div className="card p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white border-b border-slate-700/50 pb-3">Energy Configuration</h3>

                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Electricity Rate (₹/kWh)</label>
                    <input
                        type="number"
                        value={electricityRate}
                        onChange={e => setElectricityRate(parseFloat(e.target.value))}
                        step="0.5"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 transition-colors"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1.5">Carbon Intensity (kg CO₂/kWh)</label>
                    <input
                        type="number"
                        value={carbonIntensity}
                        onChange={e => setCarbonIntensity(parseFloat(e.target.value))}
                        step="0.01"
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 transition-colors"
                    />
                </div>
            </div>

            {/* Toggles */}
            <div className="card p-6 space-y-5">
                <h3 className="text-lg font-semibold text-white border-b border-slate-700/50 pb-3">Preferences</h3>

                {/* Solar toggle */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Sun size={20} className="text-amber-400" />
                        <div>
                            <p className="text-sm font-medium text-white">Solar Panel System</p>
                            <p className="text-xs text-slate-500">2kW rooftop solar array</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSolar(prev => ({ ...prev, enabled: !prev.enabled }))}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${solar.enabled ? 'bg-amber-500' : 'bg-slate-600'}`}
                    >
                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${solar.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                </div>

                {/* Notifications toggle */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Bell size={20} className="text-sky-400" />
                        <div>
                            <p className="text-sm font-medium text-white">Alert Notifications</p>
                            <p className="text-xs text-slate-500">Toast popups for high usage & peak hours</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setNotifications(!notifications)}
                        className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${notifications ? 'bg-sky-500' : 'bg-slate-600'}`}
                    >
                        <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${notifications ? 'translate-x-6' : 'translate-x-0.5'}`} />
                    </button>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
                >
                    <Save size={16} /> Save Changes
                </button>
                <button
                    onClick={handleReset}
                    className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
                >
                    <RotateCcw size={16} /> Reset Simulation
                </button>
            </div>
        </div>
    );
}
