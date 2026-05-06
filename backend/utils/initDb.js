import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import database from "../database/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, "../data");

async function createJsonTable(tableName) {
  await database.query(
    `CREATE TABLE IF NOT EXISTS ${tableName} (
       id TEXT PRIMARY KEY,
       data JSONB NOT NULL,
       created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
       updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
     )`,
  );
}

async function seedJsonData(tableName, fileName) {
  const filePath = path.join(dataDir, fileName);
  const raw = await fs.readFile(filePath, "utf8");
  const items = JSON.parse(raw);

  const { rows } = await database.query(`SELECT COUNT(1) FROM ${tableName}`);
  const count = Number(rows[0].count);
  if (count > 0) {
    return;
  }

  for (const item of items) {
    await database.query(
      `INSERT INTO ${tableName} (id, data) VALUES ($1, $2::jsonb) ON CONFLICT (id) DO NOTHING`,
      [item.id, JSON.stringify(item)],
    );
  }
}

export async function initializeDatabase() {
  await createJsonTable("players");
  await createJsonTable("teams");
  await createJsonTable("matches");

  await seedJsonData("players", "players.json");
  await seedJsonData("teams", "teams.json");
  await seedJsonData("matches", "matches.json");
}
