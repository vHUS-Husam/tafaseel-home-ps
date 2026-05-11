import express from 'express';
import { uploadImage, uploadMultipleImages } from '../controllers/uploadController.js';
import { upload } from '../config/upload.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/image', protect, adminOnly, upload.single('image'), uploadImage);
router.post('/images', protect, adminOnly, upload.array('images', 5), uploadMultipleImages);

export default router;
