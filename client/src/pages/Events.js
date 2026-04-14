import React, { useState } from 'react';
import { useEvents } from '../hooks/useData';
import './Events.css';

const EVENT_COLORS = {
  'cowrie.login.success': 'ev-danger',
  'cowrie.login.failed': 'ev-warn',
  'cowrie.command.input': 'ev-info',
  'cowrie.rl.action': 'ev-blue',
  'cowrie.session.connect': 'ev-teal',
  'cowrie.client.kex': 'ev-teal',
  'cowrie.client.version': 'ev-teal',
  'cowrie.client.size': 'ev-gray',
  'cowrie.session.params': 'ev-gray',
};

export default function Events() {
  const { events, loading, total, refetch } = useEvents();
  const [filter, setFilter] = useState('');

  const filtered = filter
    ? events.filter(e =>
        e.eventid?.includes(filter) ||
        e.src_ip?.includes(filter) ||
        e.message?.includes(filter) ||
        e.session?.includes(filter)
      )
    : events;

  return (
    <div className="events-page">
      <div className="page-header">
        <h2 className="page-title">Events</h2>
        <div className="page-meta">{total} total</div>
        <button className="refresh-btn" onClick={refetch}>↻ Refresh</button>
      </div>

      <div className="ev-toolbar">
        <input
          className="ev-search"
          placeholder="Filter by event type, IP, session or message..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
        />
        <div className="ev-types">
          {['', 'login', 'command', 'session', 'rl.action', 'client'].map(t => (
            <button key={t} className={`ev-type-btn ${filter === t ? 'active' : ''}`} onClick={() => setFilter(t)}>
              {t || 'All'}
            </button>
          ))}
        </div>
      </div>

      <div className="ev-table-wrap">
        {loading && (
          <div className="empty-state" style={{ padding: 40 }}>
            <div className="empty-text">Loading events...</div>
          </div>
        )}
        {!loading && filtered.length === 0 && (
          <div className="empty-state" style={{ padding: 40 }}>
            <div className="empty-icon">📋</div>
            <div className="empty-text">No events found</div>
            <div className="empty-sub">POST Cowrie log data to /api/events</div>
          </div>
        )}
        {filtered.length > 0 && (
          <table className="ev-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Event ID</th>
                <th>Source IP</th>
                <th>Session</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ev, i) => (
                <tr key={ev._id || i}>
                  <td className="td-ts">{new Date(ev.timestamp).toISOString().replace('T', ' ').slice(0, 23)}</td>
                  <td><span className={`ev-badge ${EVENT_COLORS[ev.eventid] || 'ev-gray'}`}>{ev.eventid}</span></td>
                  <td className="td-ip">{ev.src_ip || '—'}</td>
                  <td className="td-sess">{ev.session?.slice(0, 12) || '—'}</td>
                  <td className="td-msg">{ev.message || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
