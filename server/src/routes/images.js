const express = require('express');
const Image = require('../models/Image');
const cloudinary = require('../config/cloudinary');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const { uploadBufferToCloudinary } = require('../utils/cloudinaryHelper');

const router = express.Router();

// POST /api/v1/images/upload
router.post('/upload', protect, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please provide an image file.' });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, `pixelpress/${req.user._id}`);

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: result.secure_url,
      processedImageUrl: result.secure_url,
      publicId: result.public_id,
      originalFilename: req.file.originalname,
      fileFormat: result.format,
      fileSize: req.file.size,
      imageWidth: result.width,
      imageHeight: result.height,
      processingType: 'upload',
      processingStatus: 'completed',
    });

    res.status(201).json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/images
router.get('/', protect, async (req, res, next) => {
  try {
    const { type, limit = 50 } = req.query;
    const filter = { userId: req.user._id };
    if (type) filter.processingType = type;

    const images = await Image.find(filter).sort({ createdAt: -1 }).limit(Number(limit));
    res.json({ success: true, images });
  } catch (error) {
    next(error);
  }
});

// GET /api/v1/images/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    const image = await Image.findOne({ _id: req.params.id, userId: req.user._id });
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found.' });
    }
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// PUT /api/v1/images/:id (rename)
router.put('/:id', protect, async (req, res, next) => {
  try {
    const { originalFilename } = req.body;
    const image = await Image.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { originalFilename },
      { new: true }
    );
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found.' });
    }
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/v1/images/:id
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const image = await Image.findOne({ _id: req.params.id, userId: req.user._id });
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found.' });
    }

    if (image.publicId) {
      await cloudinary.uploader.destroy(image.publicId).catch(() => {});
    }
    if (image.processedPublicId) {
      await cloudinary.uploader.destroy(image.processedPublicId).catch(() => {});
    }

    await image.deleteOne();
    res.json({ success: true, message: 'Image deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
