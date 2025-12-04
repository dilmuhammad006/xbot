import pool from "../server/pg";

export async function addExpense(telegramId: number, amount: number, type: string) {
  const query = `
    INSERT INTO expense (telegram_id, amount, type)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;
  const res = await pool.query(query, [telegramId, amount, type]);
  return res.rows[0];
}