import React from 'react';
import { useStats, useLiveEvents } from '../hooks/useData';
import KpiCard from '../components/KpiCard';
import LiveEventStream from '../components/LiveEventStream';
import ThreatTimeline from '../components/ThreatTimeline';
import CommandTable from '../components/CommandTable';
import CryptoPanel from '../components/CryptoPanel';
import ThreatScore from '../components/ThreatScore';
import EventChart from '../components/EventChart';
import './Dashboard.css';

export default function Dashboard() {
  const { stats, loading } = useStats(5000);
  const liveEvents = useLiveEvents(3000);

  const ov = stats?.overview || {};

  // Extract kex event from live events for CryptoPanel
  const kexEvent = liveEvents.find(e => e.eventid === 'cowrie.client.kex') || null;

  // Extract rl events for CommandTable
  const rlEvents = liveEvents.filter(e => e.eventid === 'cowrie.rl.action');

  // Compute threat score from live data
  const loginSuccess = liveEvents.filter(e => e.eventid === 'cowrie.login.success').length;
  const blocked = liveEvents.filter(e => e.eventid === 'cowrie.rl.action' && e.action_name === 'BLOCK').length;
  const threatScore = Math.min(100, loginSuccess * 40 + blocked * 20 + (ov.totalEvents || 0) * 2);

  return (
    <div className="dashboard">
      {/* KPI Row — purely from API */}
      <div className="kpi-row">
        <KpiCard value={ov.loginAttempts} label="Login Attempts" color="red" icon="🎯" badge="CRITICAL" badgeType="danger" />
        <KpiCard value={ov.totalSessions} label="Captured Sessions" color="teal" icon="🔐" badge="LIVE" badgeType="ok" />
        <KpiCard value={ov.commandsBlocked} label="Commands Blocked" color="amber" icon="🛡" badge="BLOCKED" badgeType="danger" />
        <KpiCard value={ov.totalEvents} label="Events Logged" color="blue" icon="📡" />
      </div>

      {/* Chart row */}
      <div className="chart-row">
        <EventChart data={stats?.timeline || []} loading={loading} />
        <ThreatScore score={threatScore} />
      </div>

      {/* Mid row */}
      <div className="mid-row">
        <ThreatTimeline />
        <CommandTable commands={stats?.commands || []} rlEvents={rlEvents} />
        <CryptoPanel kexEvent={kexEvent} />
      </div>

      {/* Bottom row */}
      <div className="bottom-row">
        <LiveEventStream />
        <AttackerProfile overview={ov} liveEvents={liveEvents} />
      </div>
    </div>
  );
}

function AttackerProfile({ overview, liveEvents }) {
  const cred = liveEvents.find(e => e.eventid === 'cowrie.login.success');
  const attacker = overview.topAttackers?.[0];
  const versionEvent = liveEvents.find(e => e.eventid === 'cowrie.client.version');
  const sizeEvent = liveEvents.find(e => e.eventid === 'cowrie.client.size');
  const paramsEvent = liveEvents.find(e => e.eventid === 'cowrie.session.params');
  const connectEvent = liveEvents.find(e => e.eventid === 'cowrie.session.connect');

  const hasData = cred || attacker || connectEvent;

  return (
    <div className="profile-panel">
      <div className="panel-header">
        <div className="panel-title">🔍 Attacker Profile</div>
      </div>
      <div className="panel-body">
        {!hasData ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <div className="empty-text">No attacker data yet</div>
            <div className="empty-sub">POST Cowrie session events to populate</div>
          </div>
        ) : (
          <div className="fp-grid">
            {[
              { label: 'Source IP', value: attacker?._id || connectEvent?.src_ip, cls: 'fp-highlight' },
              { label: 'Protocol', value: connectEvent ? `SSH / Port ${connectEvent.dst_port || 22}` : null },
              { label: 'Client', value: versionEvent?.version },
              { label: 'Credential', value: cred ? `${cred.username} / ${cred.password}` : null, cls: 'fp-danger' },
              { label: 'Arch', value: paramsEvent?.arch },
              { label: 'Term Size', value: sizeEvent ? `${sizeEvent.width} × ${sizeEvent.height}` : null },
              { label: 'Sensor', value: connectEvent?.sensor },
              { label: 'Session', value: connectEvent?.session, cls: 'fp-mono' },
            ]
              .filter(row => row.value)
              .map(({ label, value, cls }) => (
                <div key={label} className="fp-row">
                  <div className="fp-label">{label}</div>
                  <div className={`fp-val ${cls || ''}`}>{value}</div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
