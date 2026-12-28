import express from 'express';
import {
  getAllIdees,
  getIdeeById,
  createIdee,
  updateIdee,
  deleteIdee,
  voterIdee,
  changerStatut
} from '../controllers/ideeController.js';
import { getCommentaires, createCommentaire } from '../controllers/commentaireController.js';
import { getDecision, createDecision } from '../controllers/decisionController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAllIdees);
router.get('/:id', protect, getIdeeById);
router.post('/', protect, createIdee);
router.put('/:id', protect, updateIdee);
router.delete('/:id', protect, deleteIdee);

router.put('/:id/vote', protect, voterIdee);
router.put('/:id/statut', protect, adminOnly, changerStatut);

router.get('/:id/commentaires', protect, getCommentaires);
router.post('/:id/commentaires', protect, createCommentaire);

router.get('/:id/decision', protect, getDecision);
router.post('/:id/decision', protect, adminOnly, createDecision);

export default router;
