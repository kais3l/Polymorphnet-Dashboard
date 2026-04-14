import React from 'react';
import './Panel.css';
import './CommandTable.css';

export default function CommandTable({ commands = [], rlEvents = [] }) {
  const maxCount = commands[0]?.count || 1;
  const allowCount = rlEvents.filter(e => e.action_name === 'ALLOW').length;
  const blockCount = rlEvents.filter(e => e.action_name === 'BLOCK').length;
  const total = allowCount + blockCount || 1;

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">💻 Command Intelligence</div>
        <div className="panel-badge">{commands.length} commands</div>
      </div>
      <div className="panel-body">
        {commands.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💻</div>
            <div className="empty-text">No commands captured yet</div>
            <div className="empty-sub">POST cowrie.command.input events</div>
          </div>
        ) : (
          <>
            <div className="section-title">Top Commands</div>
            <div className="bar-chart">
              {commands.slice(0, 8).map((c, i) => {
                const colors = ['bar-teal', 'bar-amber', 'bar-blue', 'bar-red', 'bar-green', 'bar-teal', 'bar-amber', 'bar-blue'];
                return (
                  <div key={i} className="bar-row">
                    <div className="bar-label" title={c._id}>{c._id || 'unknown'}</div>
                    <div className="bar-track">
                      <div className={`bar-fill ${colors[i % colors.length]}`} style={{ width: `${(c.count / maxCount) * 100}%` }} />
                    </div>
                    <div className="bar-val">{c.count}</div>
                  </div>
                );
              })}
            </div>

            {(allowCount > 0 || blockCount > 0) && (
              <div style={{ marginTop: 16 }}>
                <div className="section-title">RL Action Distribution</div>
                <div className="bar-chart">
                  <div className="bar-row">
                    <div className="bar-label">ALLOW</div>
                    <div className="bar-track"><div className="bar-fill bar-teal" style={{ width: `${(allowCount / total) * 100}%` }} /></div>
                    <div className="bar-val">{allowCount}</div>
                  </div>
                  <div className="bar-row">
                    <div className="bar-label">BLOCK</div>
                    <div className="bar-track"><div className="bar-fill bar-red" style={{ width: `${(blockCount / total) * 100}%` }} /></div>
                    <div className="bar-val">{blockCount}</div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
