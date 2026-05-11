import express from 'express';
import { getUsers, updateUserRole, toggleUserStatus } from '../controllers/userController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = express.Router();
router.get('/', protect, adminOnly, getUsers);
router.put('/:id/role', protect, adminOnly, updateUserRole);
router.put('/:id/toggle-status', protect, adminOnly, toggleUserStatus);
export default router;