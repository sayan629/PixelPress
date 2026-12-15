const express = require('express');
const crypto = require('crypto');
const Payment = require('../models/Payment');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/payments/history
router.get('/history', protect, async (req, res, next) => {
  try {
    const payments = await Payment.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, payments });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/payments/webhook
router.post('/webhook', (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (secret) {
    const signature = req.headers['x-razorpay-signature'];
    const expected = crypto.createHmac('sha256', secret).update(JSON.stringify(req.body)).digest('hex');
    if (signature !== expected) {
      return res.status(400).json({ success: false, message: 'Invalid webhook signature' });
    }
  }
  res.json({ status: 'ok' });
});

module.exports = router;
