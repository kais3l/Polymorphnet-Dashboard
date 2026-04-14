import React from 'react';
import { useLiveEvents } from '../hooks/useData';
import './Panel.css';
import './ThreatTimeline.css';

const dotColor = (eventid = '') => {
  if (eventid.includes('login.success')) return 'danger';
  if (eventid.includes('BLOCK') || eventid.includes('block')) return 'danger';
  if (eventid.includes('login.failed')) return 'warn';
  if (eventid.includes('kex') || eventid.includes('version')) return 'warn';
  if (eventid.includes('command')) return 'ok';
  return 'info';
};

const friendlyName = (eventid = '') => {
  const map = {
    'cowrie.session.connect': 'SSH Connection Established',
    'cowrie.session.closed': 'Session Closed',
    'cowrie.client.version': 'Client Version Fingerprinted',
    'cowrie.client.kex': 'KEX Algorithms Captured',
    'cowrie.client.size': 'Terminal Size Reported',
    'cowrie.session.params': 'Session Params Captured',
    'cowrie.login.success': 'Login Succeeded',
    'cowrie.login.failed': 'Login Failed',
    'cowrie.command.input': 'Command Executed',
    'cowrie.rl.action': 'RL Action Triggered',
  };
  return map[eventid] || eventid;
};

export default function ThreatTimeline() {
  const events = useLiveEvents(3000);

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">⚡ Attack Timeline</div>
        <div className="panel-badge">{events.length} events</div>
      </div>
      <div className="panel-body">
        {events.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📡</div>
            <div className="empty-text">No events yet</div>
            <div className="empty-sub">POST Cowrie logs to /api/events</div>
          </div>
        ) : (
          <div className="timeline">
            {events.slice(0, 8).map((e, i) => {
              const detail = e.input
                ? `CMD: ${e.input}`
                : e.username
                ? `${e.username}/${e.password}`
                : e.message || '';
              const ts = new Date(e.timestamp).toISOString().slice(11, 19);
              return (
                <div key={e._id || i} className="tl-item">
                  <div className={`tl-dot tl-${dotColor(e.eventid)}`} />
                  <div className="tl-content">
                    <div className={`tl-event ${dotColor(e.eventid) === 'danger' ? 'tl-danger-text' : ''}`}>
                      {friendlyName(e.eventid)}
                    </div>
                    <div className="tl-detail">{detail}</div>
                  </div>
                  <div className="tl-time">{ts}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
