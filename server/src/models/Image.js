const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    originalImageUrl: {
      type: String,
      required: true,
    },
    processedImageUrl: {
      type: String,
      default: '',
    },
    publicId: {
      type: String,
      required: true,
    },
    processedPublicId: {
      type: String,
      default: '',
    },
    originalFilename: {
      type: String,
      required: true,
    },
    fileFormat: {
      type: String,
      default: 'png',
    },
    fileSize: {
      type: Number,
      default: 0,
    },
    processedFileSize: {
      type: Number,
      default: 0,
    },
    imageWidth: {
      type: Number,
      default: 0,
    },
    imageHeight: {
      type: Number,
      default: 0,
    },
    processingType: {
      type: String,
      enum: ['upload', 'background-remove', 'resize', 'compress', 'filter', 'convert'],
      default: 'upload',
    },
    processingStatus: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'completed',
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Image', imageSchema);
