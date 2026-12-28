import express from 'express';
import { deleteCommentaire } from '../controllers/commentaireController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.delete('/:id', protect, deleteCommentaire);

export default router;
