import express from 'express';
import * as recordsController from '../controllers/records.controller.js';
import verifyToken from '../middleware/verifyToken.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

router.get('/', verifyToken, recordsController.getRecords);
router.get('/new', verifyToken, requireRole('admin', 'analyst'), recordsController.getNewRecord);
router.post('/', verifyToken, requireRole('admin', 'analyst'), recordsController.postCreateRecord);
router.get('/:id/edit', verifyToken, requireRole('admin', 'analyst'), recordsController.getEditRecord);
router.post('/:id/edit', verifyToken, requireRole('admin', 'analyst'), recordsController.postUpdateRecord);
router.post('/:id/delete', verifyToken, requireRole('admin'), recordsController.postDeleteRecord);

export default router;