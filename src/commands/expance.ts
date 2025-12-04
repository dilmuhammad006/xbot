import bot from "../core/bot.js";
import { expenseSessions } from "../core/session.js";

bot.command("expance", (ctx) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return;

  expenseSessions.set(telegramId, { step: "amount" });
  ctx.reply("💸 Xarajat summasini kiriting (so'm):");
});
