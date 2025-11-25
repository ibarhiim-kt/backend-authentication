import express from 'express';
import { signup, login, getProfile, logout} from '../controllers/authController.js';

const router = express.Router();

// Email/password signup
router.post('/signup', signup);

// Email/password login
router.post('/login', login);
router.post('/logout', logout);
router.get('/profile', getProfile);

export default router;
