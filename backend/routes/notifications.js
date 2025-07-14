const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/notifications
// @desc    Get user notifications
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // For now, return mock notifications
    // In a real app, you'd have a Notification model
    const notifications = [
      {
        id: 1,
        title: 'Welcome to HireInfluencer!',
        message: 'Your account has been successfully created.',
        type: 'info',
        read: false,
        createdAt: new Date()
      },
      {
        id: 2,
        title: 'New Campaign Available',
        message: 'A new campaign matching your profile is available.',
        type: 'success',
        read: false,
        createdAt: new Date(Date.now() - 86400000) // 1 day ago
      }
    ];

    res.json({ success: true, notifications });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/notifications/:id/read
// @desc    Mark notification as read
// @access  Private
router.put('/:id/read', auth, async (req, res) => {
  try {
    // In a real app, you'd update the notification in the database
    res.json({ success: true, message: 'Notification marked as read' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router; 