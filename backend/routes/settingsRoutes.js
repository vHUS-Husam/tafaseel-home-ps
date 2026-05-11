import express from 'express';
import { getSettings, updateSettings, patchSettings } from '../controllers/settingsController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getSettings);
router.put('/', protect, adminOnly, updateSettings);
router.patch('/', protect, adminOnly, patchSettings);

export default router;
