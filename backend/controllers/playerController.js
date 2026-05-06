import { Player } from "../models/Player.js";
import database from "../database/db.js";

// Get all players
export const getAllPlayers = async (req, res) => {
  try {
    const result = await database.query(
      `SELECT data FROM players ORDER BY data->>'name'`,
    );

    const players = result.rows.map((row) => row.data);

    res.json({
      success: true,
      count: players.length,
      data: players,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching players",
      error: error.message,
    });
  }
};

// Get player by ID
export const getPlayerById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await database.query(
      `SELECT data FROM players WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Player with ID ${id} not found`,
      });
    }

    res.json({
      success: true,
      data: result.rows[0].data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching player",
      error: error.message,
    });
  }
};

// Get players by team
export const getPlayersByTeam = async (req, res) => {
  try {
    const { team } = req.params;
    const result = await database.query(
      `
      SELECT data FROM players
      WHERE EXISTS (
        SELECT 1
        FROM jsonb_array_elements_text(data->'teams') team_name
        WHERE lower(team_name) LIKE '%' || lower($1) || '%'
      )
      `,
      [team],
    );

    const teamPlayers = result.rows.map((row) => row.data);

    res.json({
      success: true,
      count: teamPlayers.length,
      team,
      data: teamPlayers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching players by team",
      error: error.message,
    });
  }
};

// Create new player
export const createPlayer = async (req, res) => {
  try {
    const newPlayer = new Player(req.body);
    const playerJson = newPlayer.toJSON();

    const result = await database.query(
      `INSERT INTO players (id, data) VALUES ($1, $2::jsonb) RETURNING data`,
      [playerJson.id, JSON.stringify(playerJson)],
    );

    res.status(201).json({
      success: true,
      message: "Player created successfully",
      data: result.rows[0].data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating player",
      error: error.message,
    });
  }
};

// Update player
export const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const existingResult = await database.query(
      `SELECT data FROM players WHERE id = $1`,
      [id],
    );

    if (!existingResult.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Player with ID ${id} not found`,
      });
    }

    const player = new Player(existingResult.rows[0].data);
    player.update(req.body);

    const updatedResult = await database.query(
      `UPDATE players SET data = $1::jsonb, updated_at = NOW() WHERE id = $2 RETURNING data`,
      [JSON.stringify(player.toJSON()), id],
    );

    res.json({
      success: true,
      message: "Player updated successfully",
      data: updatedResult.rows[0].data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating player",
      error: error.message,
    });
  }
};

// Delete player
export const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await database.query(
      `DELETE FROM players WHERE id = $1 RETURNING id`,
      [id],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Player with ID ${id} not found`,
      });
    }

    res.json({
      success: true,
      message: "Player deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting player",
      error: error.message,
    });
  }
};

// Search players
export const searchPlayers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      const allResult = await database.query(
        `SELECT data FROM players ORDER BY data->>'name'`,
      );
      return res.json({
        success: true,
        count: allResult.rows.length,
        data: allResult.rows.map((row) => row.data),
      });
    }

    const result = await database.query(
      `
      SELECT data FROM players
      WHERE lower(data->>'name') LIKE '%' || lower($1) || '%'
        OR lower(data->>'fullName') LIKE '%' || lower($1) || '%'
        OR lower(data->>'role') LIKE '%' || lower($1) || '%'
        OR EXISTS (
          SELECT 1
          FROM jsonb_array_elements_text(data->'teams') team_name
          WHERE lower(team_name) LIKE '%' || lower($1) || '%'
        )
      ORDER BY data->>'name'
      `,
      [query],
    );

    res.json({
      success: true,
      count: result.rows.length,
      query,
      data: result.rows.map((row) => row.data),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error searching players",
      error: error.message,
    });
  }
};
