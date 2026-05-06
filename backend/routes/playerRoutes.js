import express from 'express';
import {
  getAllPlayers,
  getPlayerById,
  getPlayersByTeam,
  createPlayer,
  updatePlayer,
  deletePlayer,
  searchPlayers
} from '../controllers/playerController.js';

const router = express.Router();

// GET /api/players - Get all players
router.get('/', getAllPlayers);

// GET /api/players/search?query=... - Search players
router.get('/search', searchPlayers);

// GET /api/players/team/:team - Get players by team
router.get('/team/:team', getPlayersByTeam);

// GET /api/players/:id - Get player by ID
router.get('/:id', getPlayerById);

// POST /api/players - Create new player
router.post('/', createPlayer);

// PUT /api/players/:id - Update player
router.put('/:id', updatePlayer);

// DELETE /api/players/:id - Delete player
router.delete('/:id', deletePlayer);

export default router;




















