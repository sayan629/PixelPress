const express = require('express');
const Usage = require('../models/Usage');
const Image = require('../models/Image');
const PLANS = require('../config/plans');
const { protect } = require('../middleware/auth');
const { getCurrentBillingPeriod } = require('../utils/usageHelper');

const router = express.Router();

// GET /api/v1/usage
router.get('/', protect, async (req, res, next) => {
  try {
    const usages = await Usage.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, usages });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/usage/summary
router.get('/summary', protect, async (req, res, next) => {
  try {
    const billingPeriod = getCurrentBillingPeriod();
    const plan = PLANS[req.user.plan || 'free'] || PLANS.free;
    const usages = await Usage.find({ userId: req.user._id, billingPeriod });
    const totalImages = await Image.countDocuments({ userId: req.user._id });

    const creditsUsed = usages.reduce((sum, u) => sum + u.creditsUsed, 0);
    const bgRemoveUsed = usages
      .filter((u) => u.operationType === 'background-remove')
      .reduce((sum, u) => sum + u.creditsUsed, 0);

    res.json({
      success: true,
      summary: {
        billingPeriod,
        plan: plan.name,
        planId: plan.id,
        creditsUsed,
        monthlyCredits: plan.monthlyCredits,
        bgRemoveUsed,
        bgRemoveCredits: plan.bgRemoveCredits,
        totalImages,
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
