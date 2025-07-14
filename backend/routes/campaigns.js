const express = require('express');
const auth = require('../middleware/auth');
const Campaign = require('../models/Campaign');
const User = require('../models/User');

const router = express.Router();

// @route   GET /api/campaigns
// @desc    Get all campaigns
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    let campaigns;

    if (currentUser.userType === 'admin') {
      // Admin can see all campaigns
      campaigns = await Campaign.findAll({
        include: [
          { model: User, as: 'brand', attributes: ['id', 'name', 'email'] },
          { model: User, as: 'agency', attributes: ['id', 'name', 'email'] }
        ]
      });
    } else if (currentUser.userType === 'brand') {
      // Brands can see their own campaigns
      campaigns = await Campaign.findAll({
        where: { brandId: currentUser.id },
        include: [
          { model: User, as: 'agency', attributes: ['id', 'name', 'email'] }
        ]
      });
    } else if (currentUser.userType === 'agency') {
      // Agencies can see campaigns they're managing
      campaigns = await Campaign.findAll({
        where: { agencyId: currentUser.id },
        include: [
          { model: User, as: 'brand', attributes: ['id', 'name', 'email'] }
        ]
      });
    } else {
      // Creators can see open campaigns
      campaigns = await Campaign.findAll({
        where: { status: 'open' },
        include: [
          { model: User, as: 'brand', attributes: ['id', 'name', 'email'] },
          { model: User, as: 'agency', attributes: ['id', 'name', 'email'] }
        ]
      });
    }

    res.json({ success: true, campaigns });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/campaigns
// @desc    Create a new campaign
// @access  Private (Brands and Agencies)
router.post('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    
    if (currentUser.userType !== 'brand' && currentUser.userType !== 'agency') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const {
      title,
      description,
      category,
      totalBudget,
      requirements,
      targetAudience,
      goals,
      deadline,
      tags
    } = req.body;

    const campaignData = {
      title,
      description,
      category,
      totalBudget,
      remainingBudget: totalBudget,
      requirements,
      targetAudience,
      goals,
      deadline,
      tags: tags || [],
      status: 'draft'
    };

    if (currentUser.userType === 'brand') {
      campaignData.brandId = currentUser.id;
    } else if (currentUser.userType === 'agency') {
      campaignData.agencyId = currentUser.id;
      campaignData.brandId = req.body.brandId;
    }

    const campaign = await Campaign.create(campaignData);

    res.json({ success: true, campaign });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/campaigns/:id
// @desc    Update campaign
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    const campaign = await Campaign.findByPk(req.params.id);

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    // Check permissions
    if (currentUser.userType !== 'admin' && 
        campaign.brandId !== currentUser.id && 
        campaign.agencyId !== currentUser.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const updateFields = req.body;
    delete updateFields.brandId; // Prevent changing brand
    delete updateFields.agencyId; // Prevent changing agency

    await campaign.update(updateFields);

    res.json({ success: true, campaign });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   DELETE /api/campaigns/:id
// @desc    Delete campaign
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    const campaign = await Campaign.findByPk(req.params.id);

    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    // Check permissions
    if (currentUser.userType !== 'admin' && 
        campaign.brandId !== currentUser.id && 
        campaign.agencyId !== currentUser.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    await campaign.destroy();

    res.json({ success: true, message: 'Campaign deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/campaigns/:id/apply
// @desc    Apply to campaign (Creators only)
// @access  Private
router.post('/:id/apply', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    
    if (currentUser.userType !== 'creator') {
      return res.status(403).json({ success: false, message: 'Only creators can apply to campaigns' });
    }

    const campaign = await Campaign.findByPk(req.params.id);
    if (!campaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }

    if (campaign.status !== 'open') {
      return res.status(400).json({ success: false, message: 'Campaign is not open for applications' });
    }

    // Add creator to assigned creators if not already assigned
    const assignedCreators = campaign.assignedCreators || [];
    if (!assignedCreators.includes(currentUser.id)) {
      assignedCreators.push(currentUser.id);
      await campaign.update({ assignedCreators });
    }

    res.json({ success: true, message: 'Application submitted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router; 