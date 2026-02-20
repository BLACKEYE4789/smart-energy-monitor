import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function EfficiencyGauge({ value }) {
    return (
        <div className="card flex flex-col items-center justify-center p-6">
            <h3 className="text-slate-400 font-semibold mb-4 text-sm uppercase tracking-wider">Efficiency Score</h3>
            <div style={{ width: 140, height: 140 }}>
                <CircularProgressbar
                    value={value}
                    text={`${value}%`}
                    styles={buildStyles({
                        pathColor: value > 80 ? '#10b981' : value > 50 ? '#f59e0b' : '#ef4444',
                        textColor: '#fff',
                        trailColor: '#1e293b',
                        textSize: '18px',
                        pathTransitionDuration: 1.5
                    })}
                />
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">Based on load optimization</p>
        </div>
    );
}
