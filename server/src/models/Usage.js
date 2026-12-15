const mongoose = require('mongoose');

const usageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    operationType: {
      type: String,
      enum: ['background-remove', 'resize', 'compress', 'filter', 'convert', 'upload'],
      required: true,
    },
    creditsUsed: {
      type: Number,
      default: 1,
    },
    billingPeriod: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Usage', usageSchema);
