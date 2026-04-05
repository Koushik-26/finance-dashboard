import express from 'express';
import { getLogin, postRegister, postLogin, logout } from '../controllers/auth.controller.js';

const router = express.Router();

router.get('/login', getLogin);
router.post('/register', postRegister);
router.post('/login', postLogin);
router.post('/logout', logout);

export default router;