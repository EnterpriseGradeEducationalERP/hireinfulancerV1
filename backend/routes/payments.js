const express = require('express');
const auth = require('../middleware/auth');
const Payment = require('../models/Payment');
const User = require('../models/User');

const router = express.Router();

// @route   GET /api/payments
// @desc    Get all payments for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    let payments;

    if (currentUser.userType === 'admin') {
      // Admin can see all payments
      payments = await Payment.findAll({
        include: [
          { model: User, attributes: ['id', 'name', 'email'] }
        ]
      });
    } else {
      // Users can see their own payments
      payments = await Payment.findAll({
        where: { userId: currentUser.id }
      });
    }

    res.json({ success: true, payments });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/payments
// @desc    Create a new payment
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const {
      amount,
      currency,
      description,
      method,
      campaignId
    } = req.body;

    const payment = await Payment.create({
      userId: req.user.id,
      amount,
      currency: currency || 'INR',
      description,
      method,
      campaignId,
      status: 'pending'
    });

    res.json({ success: true, payment });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/payments/:id
// @desc    Update payment status (admin only)
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    if (currentUser.userType !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const payment = await Payment.findByPk(req.params.id);
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    const { status, transactionId } = req.body;
    const updateFields = {};
    
    if (status) updateFields.status = status;
    if (transactionId) updateFields.transactionId = transactionId;
    if (status === 'completed') updateFields.paymentDate = new Date();

    await payment.update(updateFields);

    res.json({ success: true, payment });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router; 