import express from 'express';
import {
  getAllTeams,
  getTeamById,
  getTeamByCode,
  createTeam,
  updateTeam,
  compareTeams
} from '../controllers/teamController.js';

const router = express.Router();

// GET /api/teams - Get all teams
router.get('/', getAllTeams);

// GET /api/teams/code/:code - Get team by code (AUS, NZ)
router.get('/code/:code', getTeamByCode);

// GET /api/teams/compare/:team1/:team2 - Compare two teams
router.get('/compare/:team1/:team2', compareTeams);

// GET /api/teams/:id - Get team by ID
router.get('/:id', getTeamById);

// POST /api/teams - Create new team
router.post('/', createTeam);

// PUT /api/teams/:id - Update team
router.put('/:id', updateTeam);

export default router;




















