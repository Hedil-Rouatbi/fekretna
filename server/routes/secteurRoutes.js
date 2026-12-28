import express from 'express';
import { getSecteurs } from '../controllers/secteurController.js';

const router = express.Router();

router.get('/', getSecteurs);

export default router;
