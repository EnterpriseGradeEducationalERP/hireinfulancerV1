const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // Check if user is admin
    const currentUser = await User.findByPk(req.user.id);
    if (currentUser.userType !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });

    res.json({ success: true, users });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, user });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/users/:id
// @desc    Update user (admin or own profile)
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    const targetUser = await User.findByPk(req.params.id);

    if (!targetUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check permissions
    if (currentUser.userType !== 'admin' && currentUser.id !== targetUser.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const { name, email, phone, bio, location, website, companyName, industry, socialLinks, status, verified } = req.body;

    const updateFields = {};
    if (name) updateFields.name = name;
    if (email) updateFields.email = email;
    if (phone) updateFields.phone = phone;
    if (bio) updateFields.bio = bio;
    if (location) updateFields.location = location;
    if (website) updateFields.website = website;
    if (companyName) updateFields.companyName = companyName;
    if (industry) updateFields.industry = industry;
    if (socialLinks) updateFields.socialLinks = socialLinks;

    // Only admin can update status and verified fields
    if (currentUser.userType === 'admin') {
      if (status) updateFields.status = status;
      if (verified !== undefined) updateFields.verified = verified;
    }

    await targetUser.update(updateFields);

    res.json({ success: true, user: targetUser.getPublicProfile() });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   DELETE /api/users/:id
// @desc    Delete user (admin only)
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    if (currentUser.userType !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await user.destroy();

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/users/creators
// @desc    Get all creators
// @access  Public
router.get('/creators', async (req, res) => {
  try {
    const creators = await User.findAll({
      where: { userType: 'creator', status: 'active' },
      attributes: { exclude: ['password'] }
    });

    res.json({ success: true, creators });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/users/brands
// @desc    Get all brands
// @access  Public
router.get('/brands', async (req, res) => {
  try {
    const brands = await User.findAll({
      where: { userType: 'brand', status: 'active' },
      attributes: { exclude: ['password'] }
    });

    res.json({ success: true, brands });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router; 