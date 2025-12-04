import pool from "../server/pg";

export interface User {
  id: number;
  telegram_id: number;
  name: string;
  created_at: Date;
}

export async function registerUser(
  telegramId: number,
  name: string
): Promise<User | null> {
  const query = `
    INSERT INTO users (telegram_id, name)
    VALUES ($1, $2)
    ON CONFLICT (telegram_id) DO NOTHING
    RETURNING *;
  `;

  const res = await pool.query(query, [telegramId, name]);

  return res.rows[0] || null;
}

export async function getUserByTelegramId(
  telegramId: number
): Promise<User | null> {
  const res = await pool.query(`SELECT * FROM users WHERE telegram_id = $1`, [
    telegramId,
  ]);
  return res.rows[0] || null;
}
