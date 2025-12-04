import pool from "../server/pg";

export async function getDailyReport(telegramId: number, date: string) {
  const incomeRes = await pool.query(
    `SELECT * FROM income WHERE telegram_id = $1 AND created_at::date = $2`,
    [telegramId, date]
  );
  const expenseRes = await pool.query(
    `SELECT * FROM expense WHERE telegram_id = $1 AND created_at::date = $2`,
    [telegramId, date]
  );

  const totalIncome = incomeRes.rows.reduce(
    (sum, row) => sum + Number(row.amount),
    0
  );
  const totalExpense = expenseRes.rows.reduce(
    (sum, row) => sum + Number(row.amount),
    0
  );
  const balance = totalIncome - totalExpense;

  return {
    date,
    income: incomeRes.rows,
    expense: expenseRes.rows,
    totalIncome,
    totalExpense,
    balance,
  };
}
