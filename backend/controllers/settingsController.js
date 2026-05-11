import Settings from '../models/Settings.js';
import asyncHandler from 'express-async-handler';

// @desc    Get all settings
// @route   GET /api/settings
// @access  Public
export const getSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();

  if (!settings) {
    settings = await Settings.create({
      siteName: 'تفاصيل هوم',
      siteDescription: 'متجر أثاث فاخر في نابلس - فلسطين',
      address: 'فلسطين - نابلس - شارع القدس',
      phone: '0568850800',
      whatsapp: '+972568850800',
      email: 'info@tafasel.ps',
      shippingCost: 75,
      freeShippingThreshold: 1000,
      currency: '₪',
      workingHours: {
        saturday: '10:00 ص - 11:00 م',
        sunday: '10:00 ص - 11:00 م',
        monday: '10:00 ص - 11:00 م',
        tuesday: '10:00 ص - 11:00 م',
        wednesday: '10:00 ص - 11:00 م',
        thursday: '10:00 ص - 11:00 م',
        friday: 'مغلق',
      },
      socialMedia: {
        facebook: '',
        instagram: '',
        whatsapp: '',
        telegram: '',
        tiktok: '',
      },
    });
  }

  res.status(200).json({
    success: true,
    settings,
  });
});

// @desc    Update settings
// @route   PUT /api/settings
// @access  Admin
export const updateSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();

  if (!settings) {
    settings = await Settings.create(req.body);
  } else {
    // Update only provided fields
    Object.keys(req.body).forEach((key) => {
      if (typeof req.body[key] === 'object' && !Array.isArray(req.body[key])) {
        settings[key] = { ...settings[key], ...req.body[key] };
      } else {
        settings[key] = req.body[key];
      }
    });
    await settings.save();
  }

  res.status(200).json({
    success: true,
    message: 'تم تحديث الإعدادات بنجاح',
    settings,
  });
});

// @desc    Update single field
// @route   PATCH /api/settings
// @access  Admin
export const patchSettings = asyncHandler(async (req, res) => {
  let settings = await Settings.findOne();

  if (!settings) {
    settings = await Settings.create({});
  }

  Object.keys(req.body).forEach((key) => {
    if (typeof req.body[key] === 'object' && !Array.isArray(req.body[key])) {
      settings[key] = { ...settings[key], ...req.body[key] };
    } else {
      settings[key] = req.body[key];
    }
  });

  await settings.save();

  res.status(200).json({
    success: true,
    message: 'تم التحديث بنجاح',
    settings,
  });
});
