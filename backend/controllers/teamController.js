import { Team } from "../models/Team.js";
import database from "../database/db.js";

async function getPlayersFromDb() {
  const result = await database.query(
    `SELECT data FROM players ORDER BY data->>'name'`,
  );
  return result.rows.map((row) => row.data);
}

async function findTeamById(id) {
  const result = await database.query(`SELECT data FROM teams WHERE id = $1`, [
    id,
  ]);
  return result.rows.length ? result.rows[0].data : null;
}

async function findTeamByCode(code) {
  const result = await database.query(
    `SELECT data FROM teams WHERE lower(data->>'code') = lower($1)`,
    [code],
  );
  return result.rows.length ? result.rows[0].data : null;
}

// Get all teams
export const getAllTeams = async (req, res) => {
  try {
    const teamsResult = await database.query(
      `SELECT data FROM teams ORDER BY data->>'name'`,
    );
    const players = await getPlayersFromDb();

    const teamsWithStats = teamsResult.rows.map((row) => {
      const teamObj = new Team(row.data);
      teamObj.calculateStats(players);
      return teamObj.toJSON();
    });

    res.json({
      success: true,
      count: teamsWithStats.length,
      data: teamsWithStats,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching teams",
      error: error.message,
    });
  }
};

// Get team by ID
export const getTeamById = async (req, res) => {
  try {
    const { id } = req.params;
    const team = await findTeamById(id);
    const players = await getPlayersFromDb();

    if (!team) {
      return res.status(404).json({
        success: false,
        message: `Team with ID ${id} not found`,
      });
    }

    const teamObj = new Team(team);
    teamObj.calculateStats(players);

    const teamPlayers = players.filter((p) => teamObj.players.includes(p.id));

    res.json({
      success: true,
      data: {
        ...teamObj.toJSON(),
        playerDetails: teamPlayers,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching team",
      error: error.message,
    });
  }
};

// Get team by code (AUS, NZ)
export const getTeamByCode = async (req, res) => {
  try {
    const { code } = req.params;
    const team = await findTeamByCode(code);
    const players = await getPlayersFromDb();

    if (!team) {
      return res.status(404).json({
        success: false,
        message: `Team with code ${code} not found`,
      });
    }

    const teamObj = new Team(team);
    teamObj.calculateStats(players);

    const teamPlayers = players.filter((p) => teamObj.players.includes(p.id));

    res.json({
      success: true,
      data: {
        ...teamObj.toJSON(),
        playerDetails: teamPlayers,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching team",
      error: error.message,
    });
  }
};

// Create new team
export const createTeam = async (req, res) => {
  try {
    const newTeam = new Team(req.body);
    const teamJson = newTeam.toJSON();

    const result = await database.query(
      `INSERT INTO teams (id, data) VALUES ($1, $2::jsonb) RETURNING data`,
      [teamJson.id, JSON.stringify(teamJson)],
    );

    res.status(201).json({
      success: true,
      message: "Team created successfully",
      data: result.rows[0].data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating team",
      error: error.message,
    });
  }
};

// Update team
export const updateTeam = async (req, res) => {
  try {
    const { id } = req.params;
    const existingResult = await database.query(
      `SELECT data FROM teams WHERE id = $1`,
      [id],
    );

    if (!existingResult.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Team with ID ${id} not found`,
      });
    }

    const team = new Team(existingResult.rows[0].data);
    Object.keys(req.body).forEach((key) => {
      if (key !== "id" && key !== "createdAt") {
        team[key] = req.body[key];
      }
    });
    team.updatedAt = new Date().toISOString();

    const updatedResult = await database.query(
      `UPDATE teams SET data = $1::jsonb, updated_at = NOW() WHERE id = $2 RETURNING data`,
      [JSON.stringify(team.toJSON()), id],
    );

    res.json({
      success: true,
      message: "Team updated successfully",
      data: updatedResult.rows[0].data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating team",
      error: error.message,
    });
  }
};

// Compare two teams
export const compareTeams = async (req, res) => {
  try {
    const { team1, team2 } = req.params;

    const firstTeam =
      (await findTeamById(team1)) || (await findTeamByCode(team1));
    const secondTeam =
      (await findTeamById(team2)) || (await findTeamByCode(team2));
    const players = await getPlayersFromDb();

    if (!firstTeam || !secondTeam) {
      return res.status(404).json({
        success: false,
        message: "One or both teams not found",
      });
    }

    const team1Obj = new Team(firstTeam);
    const team2Obj = new Team(secondTeam);
    team1Obj.calculateStats(players);
    team2Obj.calculateStats(players);

    const comparison = {
      team1: team1Obj.toJSON(),
      team2: team2Obj.toJSON(),
      comparison: {
        runs: {
          team1: team1Obj.totalRuns,
          team2: team2Obj.totalRuns,
          winner:
            team1Obj.totalRuns > team2Obj.totalRuns
              ? team1Obj.name
              : team2Obj.name,
        },
        wickets: {
          team1: team1Obj.totalWickets,
          team2: team2Obj.totalWickets,
          winner:
            team1Obj.totalWickets > team2Obj.totalWickets
              ? team1Obj.name
              : team2Obj.name,
        },
        strikeRate: {
          team1: team1Obj.avgStrikeRate,
          team2: team2Obj.avgStrikeRate,
          winner:
            team1Obj.avgStrikeRate > team2Obj.avgStrikeRate
              ? team1Obj.name
              : team2Obj.name,
        },
        economy: {
          team1: team1Obj.avgEconomy,
          team2: team2Obj.avgEconomy,
          winner:
            team1Obj.avgEconomy < team2Obj.avgEconomy
              ? team1Obj.name
              : team2Obj.name,
        },
      },
    };

    res.json({
      success: true,
      data: comparison,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error comparing teams",
      error: error.message,
    });
  }
};
