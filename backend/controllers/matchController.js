import { Match } from "../models/Match.js";
import database from "../database/db.js";

// Get all matches
export const getAllMatches = async (req, res) => {
  try {
    const result = await database.query(
      `SELECT data FROM matches ORDER BY data->>'date'`,
    );
    const matches = result.rows.map((row) => row.data);

    res.json({
      success: true,
      count: matches.length,
      data: matches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching matches",
      error: error.message,
    });
  }
};

// Get match by ID
export const getMatchById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await database.query(
      `SELECT data FROM matches WHERE id = $1`,
      [id],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Match with ID ${id} not found`,
      });
    }

    res.json({
      success: true,
      data: result.rows[0].data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching match",
      error: error.message,
    });
  }
};

// Get matches by format
export const getMatchesByFormat = async (req, res) => {
  try {
    const { format } = req.params;
    const result = await database.query(
      `SELECT data FROM matches WHERE lower(data->>'format') = lower($1) ORDER BY data->>'date'`,
      [format],
    );

    const matches = result.rows.map((row) => row.data);

    res.json({
      success: true,
      count: matches.length,
      format,
      data: matches,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching matches by format",
      error: error.message,
    });
  }
};

// Create new match
export const createMatch = async (req, res) => {
  try {
    const newMatch = new Match(req.body);
    const matchJson = newMatch.toJSON();

    const result = await database.query(
      `INSERT INTO matches (id, data) VALUES ($1, $2::jsonb) RETURNING data`,
      [matchJson.id, JSON.stringify(matchJson)],
    );

    res.status(201).json({
      success: true,
      message: "Match created successfully",
      data: result.rows[0].data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error creating match",
      error: error.message,
    });
  }
};

// Update match
export const updateMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const existingResult = await database.query(
      `SELECT data FROM matches WHERE id = $1`,
      [id],
    );

    if (!existingResult.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Match with ID ${id} not found`,
      });
    }

    const match = new Match(existingResult.rows[0].data);
    Object.keys(req.body).forEach((key) => {
      if (key !== "id" && key !== "createdAt") {
        match[key] = req.body[key];
      }
    });
    match.updatedAt = new Date().toISOString();

    const updatedResult = await database.query(
      `UPDATE matches SET data = $1::jsonb, updated_at = NOW() WHERE id = $2 RETURNING data`,
      [JSON.stringify(match.toJSON()), id],
    );

    res.json({
      success: true,
      message: "Match updated successfully",
      data: updatedResult.rows[0].data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Error updating match",
      error: error.message,
    });
  }
};

// Delete match
export const deleteMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await database.query(
      `DELETE FROM matches WHERE id = $1 RETURNING id`,
      [id],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: `Match with ID ${id} not found`,
      });
    }

    res.json({
      success: true,
      message: "Match deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting match",
      error: error.message,
    });
  }
};
