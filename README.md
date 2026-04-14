# Polymorphinate — Cowrie Honeypot Dashboard

A full MERN stack cybersecurity dashboard for visualizing Cowrie SSH honeypot data.

---

## Project Structure

```
polymorphinate/
├── client/                  # React frontend
│   ├── public/index.html
│   └── src/
│       ├── App.js
│       ├── index.js / index.css
│       ├── hooks/useData.js          # API data hooks
│       ├── components/
│       │   ├── Header.js/.css
│       │   ├── KpiCard.js/.css
│       │   ├── LiveEventStream.js/.css
│       │   ├── ThreatTimeline.js/.css
│       │   ├── CommandTable.js/.css
│       │   ├── CryptoPanel.js/.css
│       │   ├── ThreatScore.js/.css
│       │   ├── EventChart.js/.css
│       │   └── Panel.css
│       └── pages/
│           ├── Dashboard.js/.css
│           ├── Sessions.js/.css
│           └── Events.js/.css
├── server/                  # Express + MongoDB backend
│   ├── index.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Session.js
│   ├── routes/
│   │   ├── events.js
│   │   ├── sessions.js
│   │   └── stats.js
│   ├── package.json
│   └── .env.example
├── ingest.js                # Cowrie log ingestor CLI
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js >= 18
- MongoDB running locally (or a MongoDB Atlas URI)

---

### 1. Start MongoDB

```bash
# Local MongoDB
mongod --dbpath /data/db

# Or use Docker
docker run -d -p 27017:27017 --name mongo mongo:7
```

---

### 2. Start the Backend

```bash
cd server
cp .env.example .env          # Edit MONGO_URI if needed
npm install
npm run dev                   # Runs on http://localhost:5000
```

---

### 3. Start the Frontend

```bash
cd client
npm install
npm start                     # Runs on http://localhost:3000
```

---

### 4. Ingest Your Cowrie Logs

```bash
# From the project root
node ingest.js /path/to/cowrie.json

# Against a remote server
node ingest.js /path/to/cowrie.json --host http://your-server:5000
```

Cowrie logs must be in JSON format (one JSON object per line).
Enable JSON output in Cowrie's `cowrie.cfg`:

```ini
[output_jsonlog]
enabled = true
logfile = ${honeypot:log_path}/cowrie.json
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats/overview` | Dashboard KPI summary |
| GET | `/api/stats/timeline` | Events per hour (last 24h) |
| GET | `/api/stats/commands` | Top commands attempted |
| GET | `/api/events` | List events (filter: session, src_ip, eventid) |
| GET | `/api/events/live` | Last 20 events for live stream |
| POST | `/api/events` | Ingest events (single or batch array) |
| GET | `/api/sessions` | List sessions (filter: threat_level, src_ip) |
| GET | `/api/sessions/:id` | Single session detail |
| POST | `/api/sessions` | Create a session record |
| GET | `/api/health` | Server health check |

---

## Dashboard Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | KPIs, charts, timeline, crypto fingerprint |
| Sessions | `/sessions` | Captured sessions list + detail inspector |
| Events | `/events` | Full filterable event log table |

---

## Environment Variables

**server/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/polymorphinate
CLIENT_URL=http://localhost:3000
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Recharts |
| Backend | Node.js, Express 4, Helmet, CORS |
| Database | MongoDB 7, Mongoose 8 |
| Fonts | Rajdhani (UI), Share Tech Mono (data) |
| Styling | Pure CSS with CSS variables (dark theme) |

---

## Cowrie Event Types Supported

| Event ID | Description |
|----------|-------------|
| `cowrie.session.connect` | New SSH connection |
| `cowrie.session.closed` | Session ended |
| `cowrie.client.version` | Client SSH version string |
| `cowrie.client.kex` | Key exchange + HASSH fingerprint |
| `cowrie.client.size` | Terminal dimensions |
| `cowrie.session.params` | Architecture hint |
| `cowrie.login.success` | Successful credential capture |
| `cowrie.login.failed` | Failed login attempt |
| `cowrie.command.input` | Command executed by attacker |
| `cowrie.rl.action` | RL policy ALLOW/BLOCK decision |

---

## License

MIT — for educational and research use.
