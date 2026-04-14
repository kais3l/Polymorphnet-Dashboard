import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Panel.css';
import './EventChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <div className="tt-time">{label}</div>
        <div className="tt-val">{payload[0].value} events</div>
      </div>
    );
  }
  return null;
};

export default function EventChart({ data = [], loading }) {
  const chartData = data.map(d => ({
    time: (d._id || '').slice(11, 16),
    events: d.count,
  }));

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">📈 Event Activity</div>
        <div className="panel-badge">Last 24h</div>
      </div>
      <div className="panel-body">
        {chartData.length === 0 ? (
          <div className="empty-state" style={{ height: 140 }}>
            <div className="empty-icon">📈</div>
            <div className="empty-text">No activity data yet</div>
            <div className="empty-sub">Chart will appear after events are posted</div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="eventGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00c8b4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00c8b4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,200,180,0.08)" />
              <XAxis dataKey="time" tick={{ fill: 'rgba(200,224,240,0.45)', fontSize: 10, fontFamily: 'Share Tech Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(200,224,240,0.45)', fontSize: 10, fontFamily: 'Share Tech Mono' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="events" stroke="#00c8b4" strokeWidth={2} fill="url(#eventGrad)" dot={{ fill: '#00c8b4', r: 3 }} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
