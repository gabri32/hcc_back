import express from 'express';
import { login, register, updatePassword } from '../controllers/auth.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Rutas públicas (sin token)
router.post('/login', login);
router.post('/register', register);

// Rutas protegidas (requieren token)
router.put('/update-password/:id', verifyToken, updatePassword);

export default router;
