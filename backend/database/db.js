import pkg from "pg";
const { Client } = pkg;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error(
    "DATABASE_URL is not set. Please add it to your backend/.env file.",
  );
  process.exit(1);
}

const database = new Client({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

try {
  await database.connect();
  console.log("Connected to Postgres successfully");
} catch (error) {
  console.error("Failed to connect to Postgres:", error);
  process.exit(1);
}

export default database;
