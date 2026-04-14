const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Session = require('../models/Session');

// GET /api/stats/overview - dashboard KPIs
router.get('/overview', async (req, res) => {
  try {
    const [
      totalEvents,
      totalSessions,
      loginAttempts,
      loginSuccess,
      commandsBlocked,
      commandsAllowed,
      topAttackers,
      eventTypes,
      recentCredentials,
    ] = await Promise.all([
      Event.countDocuments(),
      Session.countDocuments(),
      Event.countDocuments({ eventid: { $in: ['cowrie.login.failed', 'cowrie.login.success'] } }),
      Event.countDocuments({ eventid: 'cowrie.login.success' }),
      Event.countDocuments({ eventid: 'cowrie.rl.action', action_name: 'BLOCK' }),
      Event.countDocuments({ eventid: 'cowrie.rl.action', action_name: 'ALLOW' }),
      Event.aggregate([
        { $group: { _id: '$src_ip', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Event.aggregate([
        { $group: { _id: '$eventid', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Event.find({ eventid: 'cowrie.login.success' })
        .sort({ timestamp: -1 })
        .limit(10)
        .select('username password src_ip timestamp session'),
    ]);

    res.json({
      totalEvents,
      totalSessions,
      loginAttempts,
      loginSuccess,
      commandsBlocked,
      commandsAllowed,
      topAttackers,
      eventTypes,
      recentCredentials,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/stats/timeline - events per hour for last 24h
router.get('/timeline', async (req, res) => {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const data = await Event.aggregate([
      { $match: { timestamp: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%dT%H:00:00Z', date: '$timestamp' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/stats/commands - top commands attempted
router.get('/commands', async (req, res) => {
  try {
    const data = await Event.aggregate([
      { $match: { eventid: 'cowrie.command.input', input: { $ne: null } } },
      { $group: { _id: '$input', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 15 },
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
