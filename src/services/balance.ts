import pool from "../server/pg";

export async function getBalance(telegramId: number) {
  const incomeRes = await pool.query(
    `SELECT COALESCE(SUM(amount),0) AS total_income FROM income WHERE telegram_id = $1`,
    [telegramId]
  );
  const expenseRes = await pool.query(
    `SELECT COALESCE(SUM(amount),0) AS total_expense FROM expense WHERE telegram_id = $1`,
    [telegramId]
  );

  const totalIncome = Number(incomeRes.rows[0].total_income);
  const totalExpense = Number(expenseRes.rows[0].total_expense);
  const balance = totalIncome - totalExpense;

  return { totalIncome, totalExpense, balance };
}
