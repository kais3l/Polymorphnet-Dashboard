import React, { useEffect, useRef } from 'react';
import './KpiCard.css';

export default function KpiCard({ value, label, color = 'teal', icon, badge, badgeType = 'ok' }) {
  const numRef = useRef(null);

  useEffect(() => {
    if (!numRef.current || value === undefined) return;
    const target = Number(value) || 0;
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      if (numRef.current) numRef.current.textContent = Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className={`kpi-card kpi-${color}`}>
      {badge && <div className={`kpi-badge badge-${badgeType}`}>{badge}</div>}
      <div className="kpi-icon">{icon}</div>
      <div className="kpi-value" ref={numRef}>0</div>
      <div className="kpi-label">{label}</div>
    </div>
  );
}
