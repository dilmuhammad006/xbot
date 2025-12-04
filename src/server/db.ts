import pool from "./pg.js";

export async function initDB() {
  await pool.query(`
 CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  telegram_id BIGINT UNIQUE NOT NULL,
  name TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS income (
  id SERIAL PRIMARY KEY,
  telegram_id BIGINT NOT NULL,
  amount NUMERIC NOT NULL,
  type TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS expense (
  id SERIAL PRIMARY KEY,
  telegram_id BIGINT NOT NULL,
  amount NUMERIC NOT NULL,
  type TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

  `);

  console.log("Database created ✅");
}
