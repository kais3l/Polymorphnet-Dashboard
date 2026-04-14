const express = require('express');
const router = express.Router();
const Session = require('../models/Session');

// GET /api/sessions
router.get('/', async (req, res) => {
  try {
    const { threat_level, src_ip, limit = 20, page = 1 } = req.query;
    const filter = {};
    if (threat_level) filter.threat_level = threat_level;
    if (src_ip) filter.src_ip = src_ip;

    const sessions = await Session.find(filter)
      .sort({ start_time: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Session.countDocuments(filter);
    res.json({ sessions, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/sessions/:id
router.get('/:id', async (req, res) => {
  try {
    const session = await Session.findOne({ session_id: req.params.id });
    if (!session) return res.status(404).json({ error: 'Session not found' });
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/sessions
router.post('/', async (req, res) => {
  try {
    const session = await Session.create(req.body);
    res.status(201).json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
