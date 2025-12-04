import { incomeSessions } from "../core";
import bot from "../core/bot";

bot.command("income", (ctx) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return;

  incomeSessions.set(telegramId, { step: "amount" });
  ctx.reply("💰 Daromad summasini kiriting (so'm):");
});
