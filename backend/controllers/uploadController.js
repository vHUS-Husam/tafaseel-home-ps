import path from 'path';
import { fileURLToPath } from 'url';
import asyncHandler from 'express-async-handler';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('لم يتم رفع أي ملف');
  }

  const imageUrl = `/uploads/${req.file.filename}`;

  res.status(200).json({
    success: true,
    message: 'تم رفع الصورة بنجاح',
    imageUrl,
  });
});

export const uploadMultipleImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error('لم يتم رفع أي ملف');
  }

  const imageUrls = req.files.map((file) => `/uploads/${file.filename}`);

  res.status(200).json({
    success: true,
    message: 'تم رفع الصور بنجاح',
    imageUrls,
  });
});
