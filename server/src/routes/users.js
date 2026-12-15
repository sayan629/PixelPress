const express = require('express');
const User = require('../models/User');
const Image = require('../models/Image');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/v1/users/profile
router.get('/profile', protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

// PUT /api/v1/users/profile
router.put('/profile', protect, async (req, res, next) => {
  try {
    const { name, avatar } = req.body;
    const updates = {};
    if (name) updates.name = name.trim();
    if (avatar !== undefined) updates.avatar = avatar;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/v1/users/account
router.delete('/account', protect, async (req, res, next) => {
  try {
    await Image.deleteMany({ userId: req.user._id });
    await User.findByIdAndDelete(req.user._id);
    res.json({ success: true, message: 'Account and associated data deleted.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
