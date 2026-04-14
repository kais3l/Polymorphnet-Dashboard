const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// GET /api/events - list events with filters
router.get('/', async (req, res) => {
  try {
    const { session, src_ip, eventid, limit = 50, page = 1 } = req.query;
    const filter = {};
    if (session) filter.session = session;
    if (src_ip) filter.src_ip = src_ip;
    if (eventid) filter.eventid = eventid;

    const events = await Event.find(filter)
      .sort({ timestamp: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Event.countDocuments(filter);
    res.json({ events, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/events/live - last 20 events for live stream
router.get('/live', async (req, res) => {
  try {
    const events = await Event.find().sort({ timestamp: -1 }).limit(20);
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events - ingest a new Cowrie event (single or batch)
router.post('/', async (req, res) => {
  try {
    const payload = Array.isArray(req.body) ? req.body : [req.body];
    const inserted = await Event.insertMany(payload, { ordered: false });
    res.status(201).json({ inserted: inserted.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/events/:id
router.delete('/:id', async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
