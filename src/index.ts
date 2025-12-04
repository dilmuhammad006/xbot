import "dotenv/config";
import { initDB } from "./server";
await initDB();
import "./server";
import "./core";
import "./commands";
import "./controllers";
import bot from "./core/bot";
import { expenseSessions, incomeSessions } from "./core";
import incomeController from "./controllers/income";
import expenseController from "./controllers/expance";
bot.on("message:text", async (ctx) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return;

  if (incomeSessions.has(telegramId)) {
    await incomeController(ctx);
  } else if (expenseSessions.has(telegramId)) {
    await expenseController(ctx);
  }
});
