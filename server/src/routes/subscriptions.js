const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const PLANS = require('../config/plans');
const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

const getRazorpayInstance = () => {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'placeholder_secret',
  });
};

// GET /api/v1/subscriptions/plans
router.get('/plans', (req, res) => {
  res.json({ success: true, plans: Object.values(PLANS) });
});

// GET /api/v1/subscriptions/current
router.get('/current', protect, async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ userId: req.user._id, status: 'active' }).sort({
      createdAt: -1,
    });
    const plan = PLANS[req.user.plan || 'free'] || PLANS.free;
    res.json({ success: true, subscription, plan });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/subscriptions/checkout
router.post('/checkout', protect, async (req, res, next) => {
  try {
    const { planId } = req.body;
    const plan = PLANS[planId];
    if (!plan || plan.price === 0) {
      return res.status(400).json({ success: false, message: 'Invalid paid plan selected.' });
    }

    const razorpay = getRazorpayInstance();
    const order = await razorpay.orders.create({
      amount: plan.price * 100, // in paise
      currency: plan.currency,
      receipt: `pp_${req.user._id}_${Date.now()}`,
      notes: { userId: String(req.user._id), planId: plan.id },
    });

    await Payment.create({
      userId: req.user._id,
      razorpayOrderId: order.id,
      amount: plan.price,
      currency: plan.currency,
      paymentStatus: 'created',
      planName: plan.id,
    });

    res.json({
      success: true,
      order,
      keyId: process.env.RAZORPAY_KEY_ID,
      plan,
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/subscriptions/verify
router.post('/verify', protect, async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId } = req.body;

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'placeholder_secret')
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment signature verification failed.' });
    }

    const plan = PLANS[planId] || PLANS.pro;
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);

    await Subscription.updateMany({ userId: req.user._id, status: 'active' }, { status: 'cancelled' });

    const subscription = await Subscription.create({
      userId: req.user._id,
      planName: plan.id,
      price: plan.price,
      billingCycle: 'monthly',
      status: 'active',
      startDate: new Date(),
      expiryDate,
    });

    await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        paymentStatus: 'paid',
        subscriptionId: subscription._id,
      }
    );

    await User.findByIdAndUpdate(req.user._id, {
      plan: plan.id,
      subscriptionId: subscription._id,
    });

    res.json({ success: true, subscription, message: `Upgraded to ${plan.name} plan!` });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/subscriptions/cancel
router.post('/cancel', protect, async (req, res, next) => {
  try {
    await Subscription.updateMany({ userId: req.user._id, status: 'active' }, { status: 'cancelled' });
    await User.findByIdAndUpdate(req.user._id, { plan: 'free', subscriptionId: null });
    res.json({ success: true, message: 'Subscription cancelled. Reverted to Free plan.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
