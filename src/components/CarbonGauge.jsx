import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function CarbonGauge({ value }) {
    const percentage = Math.min((value / 200) * 100, 100);

    return (
        <div className="card flex flex-col items-center justify-center p-6">
            <h3 className="text-slate-400 font-semibold mb-4 text-sm uppercase tracking-wider">Carbon Footprint</h3>
            <div style={{ width: 140, height: 140 }}>
                <CircularProgressbar
                    value={percentage}
                    text={`${value.toFixed(1)}kg`}
                    styles={buildStyles({
                        pathColor: '#ff4d6d',
                        textColor: '#fff',
                        trailColor: '#1e293b',
                        textSize: '14px',
                    })}
                />
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">Avg household: 4.5kg / day</p>
        </div>
    );
}
