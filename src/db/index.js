import pkg from "pg";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const { Pool } = pkg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// optional: auto-log when a connection is created
pool.on("connect", () => {
  console.log("✅ PostgreSQL connected");
});

// function to test DB
export async function testDB() {
  try {
    await pool.query("SELECT 1");
    console.log("🧪 DB test query successful");
  } catch (err) {
    console.error("❌ DB test failed:", err.message);
    throw err;
  }
}
