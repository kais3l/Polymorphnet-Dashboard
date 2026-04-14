import React from 'react';
import './Panel.css';
import './CryptoPanel.css';

export default function CryptoPanel({ kexEvent = null }) {
  const hassh = kexEvent?.hassh || null;
  const kexAlgs = kexEvent?.kexAlgs || [];
  const encCS = kexEvent?.encCS || [];
  const macCS = kexEvent?.macCS || [];

  if (!kexEvent) {
    return (
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">🔑 Crypto Fingerprint</div>
        </div>
        <div className="panel-body">
          <div className="empty-state">
            <div className="empty-icon">🔑</div>
            <div className="empty-text">No KEX data yet</div>
            <div className="empty-sub">POST cowrie.client.kex events</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">🔑 Crypto Fingerprint</div>
      </div>
      <div className="panel-body">

        <div className="section-title">HASSH Signature</div>
        <div className="hassh-box">{hassh || '—'}</div>

        {kexAlgs.length > 0 && (
          <>
            <div className="section-title" style={{ marginTop: 14 }}>KEX Algorithms</div>
            <div className="kex-grid">
              {kexAlgs.slice(0, 4).map((k, i) => (
                <div key={i} className="kex-item">
                  <div className="kex-label">{['Preferred', 'Fallback', 'Legacy', 'Exchange'][i] || `ALG ${i + 1}`}</div>
                  <div className="kex-val">{k}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {encCS.length > 0 && (
          <>
            <div className="section-title" style={{ marginTop: 14 }}>Cipher Suites</div>
            <div className="bar-chart">
              {encCS.slice(0, 4).map((c, i) => {
                const colors = ['bar-teal', 'bar-blue', 'bar-amber', 'bar-green'];
                const pct = 95 - i * 12;
                return (
                  <div key={i} className="bar-row">
                    <div className="bar-label">{c.split('@')[0]}</div>
                    <div className="bar-track"><div className={`bar-fill ${colors[i % colors.length]}`} style={{ width: `${pct}%` }} /></div>
                    <div className="bar-val" />
                  </div>
                );
              })}
            </div>
          </>
        )}

        {macCS.length > 0 && (
          <div className="mac-info">
            <span className="mac-label">MAC:</span>
            <span className="mac-val">{macCS.slice(0, 3).join(', ')}</span>
          </div>
        )}
      </div>
    </div>
  );
}
