import express from 'express';
import { getLogs } from '../controllers/logController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = express.Router();
router.get('/', protect, adminOnly, getLogs);
export default router;