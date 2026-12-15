const express = require('express');
const axios = require('axios');
const Image = require('../models/Image');
const cloudinary = require('../config/cloudinary');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const { uploadBufferToCloudinary } = require('../utils/cloudinaryHelper');
const { checkCredits, recordUsage } = require('../utils/usageHelper');

const router = express.Router();

// Helper to ensure an image is uploaded to Cloudinary if sent as multipart file
const resolveSourceImage = async (req) => {
  if (req.file) {
    const uploaded = await uploadBufferToCloudinary(req.file.buffer, `pixelpress/${req.user._id}`);
    return {
      originalImageUrl: uploaded.secure_url,
      publicId: uploaded.public_id,
      originalFilename: req.file.originalname,
      fileFormat: uploaded.format,
      fileSize: req.file.size,
      width: uploaded.width,
      height: uploaded.height,
      buffer: req.file.buffer,
    };
  }
  if (req.body.imageId) {
    const existing = await Image.findOne({ _id: req.body.imageId, userId: req.user._id });
    if (!existing) throw Object.assign(new Error('Image not found.'), { statusCode: 404 });
    return {
      originalImageUrl: existing.originalImageUrl,
      publicId: existing.publicId,
      originalFilename: existing.originalFilename,
      fileFormat: existing.fileFormat,
      fileSize: existing.fileSize,
      width: existing.imageWidth,
      height: existing.imageHeight,
    };
  }
  throw Object.assign(new Error('Please upload an image or provide an imageId.'), { statusCode: 400 });
};

// POST /api/v1/editor/background-remove
router.post('/background-remove', protect, upload.single('image'), async (req, res, next) => {
  try {
    const creditCheck = await checkCredits(req.user, 'background-remove');
    if (!creditCheck.allowed) {
      return res.status(403).json({ success: false, message: creditCheck.message });
    }

    const src = await resolveSourceImage(req);

    let processedUrl = src.originalImageUrl;
    let processedPublicId = '';

    if (process.env.CLEARBACKDROP_API_KEY && process.env.CLEARBACKDROP_API_URL) {
      try {
        const formData = new FormData();
        if (src.buffer) {
          formData.append('image', new Blob([src.buffer]), src.originalFilename);
        } else {
          formData.append('image_url', src.originalImageUrl);
        }

        const response = await axios.post(process.env.CLEARBACKDROP_API_URL, formData, {
          headers: {
            'x-api-key': process.env.CLEARBACKDROP_API_KEY,
          },
          responseType: 'arraybuffer',
        });

        const uploadedProcessed = await uploadBufferToCloudinary(
          Buffer.from(response.data),
          `pixelpress/${req.user._id}/bg-removed`,
          { format: 'png' }
        );
        processedUrl = uploadedProcessed.secure_url;
        processedPublicId = uploadedProcessed.public_id;
      } catch (cbErr) {
        console.warn('ClearBackdrop API unavailable, using original image URL:', cbErr.message);
        processedUrl = src.originalImageUrl;
      }
    } else {
      processedUrl = src.originalImageUrl;
    }

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: src.originalImageUrl,
      processedImageUrl: processedUrl,
      publicId: src.publicId,
      processedPublicId,
      originalFilename: src.originalFilename,
      fileFormat: 'png',
      fileSize: src.fileSize,
      imageWidth: src.width,
      imageHeight: src.height,
      processingType: 'background-remove',
      processingStatus: 'completed',
    });

    await recordUsage(req.user._id, 'background-remove', 1);
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/editor/resize
router.post('/resize', protect, upload.single('image'), async (req, res, next) => {
  try {
    const creditCheck = await checkCredits(req.user, 'resize');
    if (!creditCheck.allowed) {
      return res.status(403).json({ success: false, message: creditCheck.message });
    }

    const src = await resolveSourceImage(req);
    const width = req.body.width ? Number(req.body.width) : undefined;
    const height = req.body.height ? Number(req.body.height) : undefined;
    const maintainAspectRatio = req.body.maintainAspectRatio !== 'false';

    const transformation = {
      width,
      height,
      crop: maintainAspectRatio ? 'limit' : 'scale',
    };

    const processedUrl = cloudinary.url(src.publicId, {
      transformation: [transformation],
      secure: true,
    });

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: src.originalImageUrl,
      processedImageUrl: processedUrl,
      publicId: src.publicId,
      originalFilename: src.originalFilename,
      fileFormat: src.fileFormat,
      fileSize: src.fileSize,
      imageWidth: width || src.width,
      imageHeight: height || src.height,
      processingType: 'resize',
      processingStatus: 'completed',
      metadata: { width, height, maintainAspectRatio, preset: req.body.preset || 'custom' },
    });

    await recordUsage(req.user._id, 'resize', 1);
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/editor/compress
router.post('/compress', protect, upload.single('image'), async (req, res, next) => {
  try {
    const creditCheck = await checkCredits(req.user, 'compress');
    if (!creditCheck.allowed) {
      return res.status(403).json({ success: false, message: creditCheck.message });
    }

    const src = await resolveSourceImage(req);
    const quality = req.body.quality ? Number(req.body.quality) : 'auto';

    const processedUrl = cloudinary.url(src.publicId, {
      quality,
      fetch_format: 'auto',
      secure: true,
    });

    const estimatedRatio = typeof quality === 'number' ? Math.max(0.15, quality / 100) : 0.6;
    const compressedSize = Math.round(src.fileSize * estimatedRatio);

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: src.originalImageUrl,
      processedImageUrl: processedUrl,
      publicId: src.publicId,
      originalFilename: src.originalFilename,
      fileFormat: src.fileFormat,
      fileSize: src.fileSize,
      processedFileSize: compressedSize,
      imageWidth: src.width,
      imageHeight: src.height,
      processingType: 'compress',
      processingStatus: 'completed',
      metadata: { quality },
    });

    await recordUsage(req.user._id, 'compress', 1);
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/editor/filter
router.post('/filter', protect, upload.single('image'), async (req, res, next) => {
  try {
    const creditCheck = await checkCredits(req.user, 'filter');
    if (!creditCheck.allowed) {
      return res.status(403).json({ success: false, message: creditCheck.message });
    }

    const src = await resolveSourceImage(req);
    const {
      grayscale,
      blur,
      sharpen,
      brightness,
      contrast,
      saturation,
      sepia,
      vintage,
      vignette,
    } = req.body;

    const effects = [];
    if (grayscale === 'true' || grayscale === true) effects.push({ effect: 'grayscale' });
    if (sepia === 'true' || sepia === true) effects.push({ effect: 'sepia:80' });
    if (vintage === 'true' || vintage === true) effects.push({ effect: 'art:audrey' });
    if (vignette === 'true' || vignette === true) effects.push({ effect: 'vignette:50' });
    if (blur && Number(blur) > 0) effects.push({ effect: `blur:${Number(blur)}` });
    if (sharpen && Number(sharpen) > 0) effects.push({ effect: `sharpen:${Number(sharpen)}` });
    if (brightness && Number(brightness) !== 0) effects.push({ effect: `brightness:${Number(brightness)}` });
    if (contrast && Number(contrast) !== 0) effects.push({ effect: `contrast:${Number(contrast)}` });
    if (saturation && Number(saturation) !== 0) effects.push({ effect: `saturation:${Number(saturation)}` });

    const processedUrl = cloudinary.url(src.publicId, {
      transformation: effects,
      secure: true,
    });

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: src.originalImageUrl,
      processedImageUrl: processedUrl,
      publicId: src.publicId,
      originalFilename: src.originalFilename,
      fileFormat: src.fileFormat,
      fileSize: src.fileSize,
      imageWidth: src.width,
      imageHeight: src.height,
      processingType: 'filter',
      processingStatus: 'completed',
      metadata: req.body,
    });

    await recordUsage(req.user._id, 'filter', 1);
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

// POST /api/v1/editor/convert
router.post('/convert', protect, upload.single('image'), async (req, res, next) => {
  try {
    const creditCheck = await checkCredits(req.user, 'convert');
    if (!creditCheck.allowed) {
      return res.status(403).json({ success: false, message: creditCheck.message });
    }

    const src = await resolveSourceImage(req);
    const targetFormat = (req.body.format || 'webp').toLowerCase();
    const allowedFormats = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

    if (!allowedFormats.includes(targetFormat)) {
      return res.status(400).json({ success: false, message: 'Unsupported target format.' });
    }

    const processedUrl = cloudinary.url(src.publicId, {
      format: targetFormat,
      secure: true,
    });

    const image = await Image.create({
      userId: req.user._id,
      originalImageUrl: src.originalImageUrl,
      processedImageUrl: processedUrl,
      publicId: src.publicId,
      originalFilename: src.originalFilename,
      fileFormat: targetFormat,
      fileSize: src.fileSize,
      imageWidth: src.width,
      imageHeight: src.height,
      processingType: 'convert',
      processingStatus: 'completed',
      metadata: { targetFormat },
    });

    await recordUsage(req.user._id, 'convert', 1);
    res.json({ success: true, image });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
