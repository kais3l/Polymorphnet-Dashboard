import React from 'react';
import { useLiveEvents } from '../hooks/useData';
import './LiveEventStream.css';

const eventColor = (eventid) => {
  if (!eventid) return 'info';
  if (eventid.includes('login.success')) return 'danger';
  if (eventid.includes('BLOCK') || eventid.includes('block')) return 'danger';
  if (eventid.includes('login.failed')) return 'warn';
  if (eventid.includes('command')) return 'ok';
  return 'info';
};

export default function LiveEventStream() {
  const events = useLiveEvents(3000);

  return (
    <div className="stream-panel">
      <div className="panel-header">
        <div className="panel-title">⚡ Live Event Stream</div>
        <div className="panel-badge">{events.length} recent</div>
      </div>
      <div className="stream-body">
        {events.length === 0 ? (
          <div className="stream-empty">Waiting for events...</div>
        ) : (
          events.slice(0, 8).map((ev, i) => (
            <div key={ev._id || i} className={`stream-line stream-${eventColor(ev.eventid)}`}>
              <span className="stream-ts">[{new Date(ev.timestamp).toISOString().slice(11, 19)}]</span>
              <span className="stream-event">{ev.eventid}</span>
              {ev.src_ip && <span className="stream-ip">{ev.src_ip}</span>}
              {ev.input && <span className="stream-detail">CMD: {ev.input}</span>}
              {ev.username && <span className="stream-detail">{ev.username}/{ev.password}</span>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
