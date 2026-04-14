import React, { useState } from 'react';
import { useSessions } from '../hooks/useData';
import './Sessions.css';

const levelClass = { LOW: 'lvl-low', MEDIUM: 'lvl-med', HIGH: 'lvl-high', CRITICAL: 'lvl-crit' };

export default function Sessions() {
  const { sessions, loading, total } = useSessions();
  const [selected, setSelected] = useState(null);

  return (
    <div className="sessions-page">
      <div className="page-header">
        <h2 className="page-title">Sessions</h2>
        <div className="page-meta">{total} total captured</div>
      </div>

      <div className="sessions-layout">
        <div className="sessions-list">
          {loading && (
            <div className="empty-state">
              <div className="empty-text">Loading...</div>
            </div>
          )}
          {!loading && sessions.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔐</div>
              <div className="empty-text">No sessions yet</div>
              <div className="empty-sub">POST to /api/sessions to populate</div>
            </div>
          )}
          {sessions.map((s) => (
            <div
              key={s.session_id}
              className={`session-card ${selected?.session_id === s.session_id ? 'active' : ''}`}
              onClick={() => setSelected(s)}
            >
              <div className="sc-top">
                <span className="sc-id">{s.session_id}</span>
                <span className={`sc-level ${levelClass[s.threat_level] || 'lvl-low'}`}>{s.threat_level}</span>
              </div>
              <div className="sc-ip">{s.src_ip}:{s.src_port}</div>
              <div className="sc-meta">
                {s.login_success && <span className="sc-tag tag-red">root access</span>}
                <span className="sc-tag tag-blue">{s.protocol?.toUpperCase()}</span>
                <span className="sc-muted">{s.events_count} events</span>
              </div>
            </div>
          ))}
        </div>

        {selected ? (
          <div className="session-detail">
            <div className="sd-header">
              <div className="sd-title">Session Detail</div>
              <button className="sd-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="sd-body">
              {[
                { label: 'Session ID', value: selected.session_id },
                { label: 'Source IP', value: `${selected.src_ip}:${selected.src_port}` },
                { label: 'Protocol', value: selected.protocol?.toUpperCase() },
                { label: 'Sensor', value: selected.sensor },
                { label: 'Client', value: selected.client_version },
                { label: 'Credential', value: selected.username ? `${selected.username} / ${selected.password}` : '—' },
                { label: 'Commands', value: selected.commands?.join(', ') || '—' },
                { label: 'Blocked', value: selected.commands_blocked ?? '—' },
                { label: 'Allowed', value: selected.commands_allowed ?? '—' },
                { label: 'Threat Score', value: selected.threat_score != null ? `${selected.threat_score} / 100` : '—' },
                { label: 'Start Time', value: selected.start_time ? new Date(selected.start_time).toISOString().replace('T', ' ').slice(0, 19) : '—' },
              ].map(({ label, value }) => (
                <div key={label} className="sd-row">
                  <div className="sd-label">{label}</div>
                  <div className="sd-val">{value ?? '—'}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="session-detail sd-empty">
            <div className="sd-empty-text">Select a session to inspect</div>
          </div>
        )}
      </div>
    </div>
  );
}
