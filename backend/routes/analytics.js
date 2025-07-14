const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const Campaign = require('../models/Campaign');
const Payment = require('../models/Payment');
const Todo = require('../models/Todo');

const router = express.Router();

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard analytics
// @access  Private
router.get('/dashboard', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    let analytics = {};

    if (currentUser.userType === 'admin') {
      // Admin analytics
      const totalUsers = await User.count();
      const totalCampaigns = await Campaign.count();
      const totalPayments = await Payment.count();
      const totalTodos = await Todo.count();

      const recentUsers = await User.findAll({
        order: [['createdAt', 'DESC']],
        limit: 5,
        attributes: ['id', 'name', 'email', 'userType', 'createdAt']
      });

      const recentCampaigns = await Campaign.findAll({
        order: [['createdAt', 'DESC']],
        limit: 5,
        include: [
          { model: User, as: 'brand', attributes: ['id', 'name'] }
        ]
      });

      analytics = {
        totalUsers,
        totalCampaigns,
        totalPayments,
        totalTodos,
        recentUsers,
        recentCampaigns,
        userTypeDistribution: {
          creators: await User.count({ where: { userType: 'creator' } }),
          brands: await User.count({ where: { userType: 'brand' } }),
          agencies: await User.count({ where: { userType: 'agency' } })
        },
        campaignStatusDistribution: {
          draft: await Campaign.count({ where: { status: 'draft' } }),
          open: await Campaign.count({ where: { status: 'open' } }),
          in_progress: await Campaign.count({ where: { status: 'in_progress' } }),
          completed: await Campaign.count({ where: { status: 'completed' } })
        }
      };
    } else if (currentUser.userType === 'brand') {
      // Brand analytics
      const userCampaigns = await Campaign.findAll({
        where: { brandId: currentUser.id }
      });

      const totalSpent = await Payment.sum('amount', {
        where: { userId: currentUser.id, status: 'completed' }
      });

      analytics = {
        totalCampaigns: userCampaigns.length,
        totalSpent: totalSpent || 0,
        activeCampaigns: userCampaigns.filter(c => c.status === 'in_progress').length,
        completedCampaigns: userCampaigns.filter(c => c.status === 'completed').length,
        recentCampaigns: userCampaigns.slice(0, 5)
      };
    } else if (currentUser.userType === 'creator') {
      // Creator analytics
      const appliedCampaigns = await Campaign.findAll({
        where: {
          assignedCreators: { [require('sequelize').Op.contains]: [currentUser.id] }
        }
      });

      const totalEarnings = await Payment.sum('amount', {
        where: { userId: currentUser.id, status: 'completed' }
      });

      analytics = {
        appliedCampaigns: appliedCampaigns.length,
        totalEarnings: totalEarnings || 0,
        activeCampaigns: appliedCampaigns.filter(c => c.status === 'in_progress').length,
        completedCampaigns: appliedCampaigns.filter(c => c.status === 'completed').length,
        recentCampaigns: appliedCampaigns.slice(0, 5)
      };
    } else if (currentUser.userType === 'agency') {
      // Agency analytics
      const managedCampaigns = await Campaign.findAll({
        where: { agencyId: currentUser.id }
      });

      analytics = {
        managedCampaigns: managedCampaigns.length,
        activeCampaigns: managedCampaigns.filter(c => c.status === 'in_progress').length,
        completedCampaigns: managedCampaigns.filter(c => c.status === 'completed').length,
        recentCampaigns: managedCampaigns.slice(0, 5)
      };
    }

    res.json({ success: true, analytics });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/analytics/users
// @desc    Get user analytics (admin only)
// @access  Private
router.get('/users', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    if (currentUser.userType !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const users = await User.findAll({
      attributes: ['id', 'name', 'email', 'userType', 'status', 'createdAt']
    });

    const userStats = {
      total: users.length,
      byType: {
        creators: users.filter(u => u.userType === 'creator').length,
        brands: users.filter(u => u.userType === 'brand').length,
        agencies: users.filter(u => u.userType === 'agency').length
      },
      byStatus: {
        active: users.filter(u => u.status === 'active').length,
        pending: users.filter(u => u.status === 'pending').length,
        suspended: users.filter(u => u.status === 'suspended').length
      }
    };

    res.json({ success: true, userStats, users });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router; 