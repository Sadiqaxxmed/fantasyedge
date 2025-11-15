import express from 'express';
import { fetchPlayers } from '../controllers/sleeperController.js';

const router = express.Router();

router.get('/players', fetchPlayers);

export default router;
