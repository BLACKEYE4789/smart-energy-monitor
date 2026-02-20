import React from 'react';
import { useEnergy } from '../context/EnergyContext';
import { WEATHER_TYPES } from '../simulation/constants';
import { Sun } from 'lucide-react';

export default function WeatherWidget() {
    const { weather, stats, currentTariff, time } = useEnergy();
    const hour = time.getHours();
    const isNight = hour < 6 || hour >= 18;

    let displayWeather = { ...WEATHER_TYPES[weather] };
    if (isNight) {
        if (weather === 'Sunny') {
            displayWeather.label = 'Clear Night';
            displayWeather.icon = '🌙';
            displayWeather.description = 'Starry skies, no solar';
        } else if (weather === 'Cloudy') {
            displayWeather.label = 'Cloudy Night';
            displayWeather.icon = '☁️';
            displayWeather.description = 'Overcast, no solar';
        } else if (weather === 'Rainy') {
            displayWeather.label = 'Rainy Night';
            displayWeather.icon = '🌧️';
            displayWeather.description = 'Rainy, no solar';
        } else if (weather === 'Stormy') {
            displayWeather.label = 'Stormy Night';
            displayWeather.icon = '⛈️';
            displayWeather.description = 'Stormy conditions';
        }
    }

    return (
        <div className="glass-card p-4 rounded-xl border border-slate-700/50">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-3">Conditions & Tariff</p>

            {/* Weather */}
            <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{displayWeather.icon}</span>
                <div>
                    <p className="text-lg font-bold text-white">{displayWeather.label}</p>
                    <p className="text-xs text-slate-400">{displayWeather.description}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <Sun size={12} className={isNight ? "text-slate-600" : "text-amber-400"} />
                        <span className={`text-xs font-medium ${isNight ? "text-slate-500" : "text-amber-400"}`}>
                            {isNight ? "Solar: 0% (Night)" : `Solar: ${Math.round((displayWeather.solarMultiplier || 1) * 100)}% efficiency`}
                        </span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-slate-700/50 my-2" />

            {/* Current Tariff */}
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-xs text-slate-500">Current Rate</p>
                    <p className={`text-base font-bold ${currentTariff?.color ?? 'text-slate-300'}`}>
                        {currentTariff?.label ?? 'Standard'}
                    </p>
                </div>
                <div className="text-right">
                    <p className={`text-xl font-bold ${currentTariff?.color ?? 'text-slate-300'}`}>
                        ₹{currentTariff?.rate?.toFixed(2) ?? '7.00'}
                    </p>
                    <p className="text-xs text-slate-500">per kWh</p>
                </div>
            </div>
        </div>
    );
}
