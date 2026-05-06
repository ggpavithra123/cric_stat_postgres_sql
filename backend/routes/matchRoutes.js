import express from 'express';
import {
  getAllMatches,
  getMatchById,
  getMatchesByFormat,
  createMatch,
  updateMatch,
  deleteMatch
} from '../controllers/matchController.js';

const router = express.Router();

// GET /api/matches - Get all matches
router.get('/', getAllMatches);

// GET /api/matches/format/:format - Get matches by format (Test, ODI, T20I)
router.get('/format/:format', getMatchesByFormat);

// GET /api/matches/:id - Get match by ID
router.get('/:id', getMatchById);

// POST /api/matches - Create new match
router.post('/', createMatch);

// PUT /api/matches/:id - Update match
router.put('/:id', updateMatch);

// DELETE /api/matches/:id - Delete match
router.delete('/:id', deleteMatch);

export default router;




















