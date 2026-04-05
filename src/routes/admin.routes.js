import express from 'express';
import * as adminController from '../controllers/admin.controller.js';
import verifyToken from '../middleware/verifyToken.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

router.get('/users', verifyToken, requireRole('admin'), adminController.getUsers);
router.post('/users/:id/role', verifyToken, requireRole('admin'), adminController.postUpdateRole);
router.post('/users/:id/status', verifyToken, requireRole('admin'), adminController.postToggleStatus);

export default router;