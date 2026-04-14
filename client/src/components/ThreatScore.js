import React from 'react';
import './Panel.css';
import './ThreatScore.css';

export default function ThreatScore({ score = 75 }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const level = score >= 80 ? 'CRITICAL' : score >= 60 ? 'HIGH' : score >= 40 ? 'MEDIUM' : 'LOW';
  const levelColor = { CRITICAL: 'var(--red)', HIGH: 'var(--amber)', MEDIUM: 'var(--blue)', LOW: 'var(--teal)' }[level];

  const indicators = [
    { label: 'Root Login', value: 'HIGH', color: 'ind-red' },
    { label: 'Recon', value: 'MED', color: 'ind-amber' },
    { label: 'Contained', value: 'YES', color: 'ind-teal' },
    { label: 'Escalation', value: 'LOW', color: 'ind-blue' },
  ];

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">⚠ Threat Score</div>
        <div className="panel-badge" style={{ color: levelColor, borderColor: levelColor }}>{level}</div>
      </div>
      <div className="panel-body ts-body">
        <div className="ring-wrap">
          <div className="ring-container">
            <svg width="120" height="120" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle className="ring-bg" cx="50" cy="50" r={radius} />
              <circle
                className="ring-fill"
                cx="50" cy="50" r={radius}
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: offset,
                  stroke: levelColor,
                }}
              />
            </svg>
            <div className="ring-value">
              <div className="ring-num" style={{ color: levelColor }}>{score}</div>
              <div className="ring-label">/100</div>
            </div>
          </div>
        </div>

        <div className="ind-grid">
          {indicators.map(({ label, value, color }) => (
            <div key={label} className={`ind-item ${color}`}>
              <div className="ind-label">{label}</div>
              <div className="ind-val">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
