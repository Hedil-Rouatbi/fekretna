import express from 'express';
import {
  registerUser,
  loginUser,
  getProfil,
  updateProfil
} from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profil', protect, getProfil);
router.put('/profil', protect, updateProfil);

export default router;
