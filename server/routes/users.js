const express = require('express');
const router = express.Router();
const store = require('../store');

// GET /api/users — leaderboard
router.get('/', (req, res) => {
  const users = store.getAllUsers();
  res.json({ success: true, data: users });
});

// GET /api/stats — aggregated stats
router.get('/stats', (req, res) => {
  const stats = store.getStats();
  res.json({ success: true, data: stats });
});

// GET /api/users/activities — recent activities
router.get('/activities', (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const activities = store.getActivities(limit);
  res.json({ success: true, data: activities });
});

// POST /api/users/register — register or get demo user
router.post('/register', (req, res) => {
  const { userId, name } = req.body;
  const user = store.getOrCreateUser(userId || 'usr-demo', name || 'Demo User');
  res.json({ success: true, data: user });
});

// GET /api/users/:id — get user profile
router.get('/:id', (req, res) => {
  const user = store.getUser(req.params.id);
  if (!user) return res.status(404).json({ success: false, error: 'User not found' });
  res.json({ success: true, data: user });
});

module.exports = router;
