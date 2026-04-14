#!/usr/bin/env node
/**
 * Polymorphinate - Cowrie Log Ingestor
 * Usage: node ingest.js /path/to/cowrie.json [--host http://localhost:5000]
 *
 * Reads a Cowrie JSON log file (one JSON object per line) and
 * POSTs events to the Polymorphinate API in batches.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

const args = process.argv.slice(2);
const logFile = '/home/ubuntu/cowrie/var/log/cowrie/cowrie.json';
const hostIndex = args.indexOf('--host');
const host = hostIndex !== -1 ? args[hostIndex + 1] : 'http://localhost:5000';

if (!logFile) {
  console.error('Usage: node ingest.js <cowrie-log.json> [--host http://localhost:5000]');
  process.exit(1);
}

const BATCH_SIZE = 50;

async function post(url, data) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const parsed = new URL(url);
    const lib = parsed.protocol === 'https:' ? https : http;
    const req = lib.request({
      hostname: parsed.hostname,
      port: parsed.port,
      path: parsed.pathname,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) },
    }, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ status: res.statusCode, body: d }));
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  const content = fs.readFileSync(path.resolve(logFile), 'utf8');
  const lines = content.split('\n').filter(l => l.trim());
  const events = [];

  for (const line of lines) {
    try {
      const obj = JSON.parse(line);
      // Normalize timestamp
      if (obj.timestamp) obj.timestamp = new Date(obj.timestamp);
      events.push(obj);
    } catch {
      console.warn('Skipping invalid JSON line:', line.slice(0, 60));
    }
  }

  console.log(`Parsed ${events.length} events from ${logFile}`);

  let sent = 0;
  for (let i = 0; i < events.length; i += BATCH_SIZE) {
    const batch = events.slice(i, i + BATCH_SIZE);
    try {
      const res = await post(`${host}/api/events`, batch);
      sent += batch.length;
      process.stdout.write(`\rIngested ${sent}/${events.length} events...`);
    } catch (err) {
      console.error('\nBatch failed:', err.message);
    }
  }

  console.log(`\nDone! ${sent} events ingested into ${host}`);
}

main().catch(console.error);
