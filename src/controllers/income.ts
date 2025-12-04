import { Context } from "grammy";
import { addIncome } from "../services/insert.money.js";
import { incomeSessions } from "../core/session.js";

const incomeController = async (ctx: Context) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return ctx.reply("Xatolik: ID topilmadi.");

  const text = ctx.message?.text?.trim();
  if (!text) return;

  const session = incomeSessions.get(telegramId);
  if (!session) return; 

  if (session.step === "amount") {
    const amount = Number(text);
    if (isNaN(amount)) return ctx.reply("Iltimos, raqam kiriting.");
    session.amount = amount;
    session.step = "type";
    incomeSessions.set(telegramId, session);
    return ctx.reply("Daromad turini kiriting (misol: ish, bonus, boshqa):");
  }

  if (session.step === "type") {
    const type = text;
    const amount = session.amount!;
    const newIncome = await addIncome(telegramId, amount, type);
    incomeSessions.delete(telegramId);
    return ctx.reply(
      `✅ Daromad saqlandi: ${newIncome.amount} so'm (${newIncome.type})`
    );
  }
};

export default incomeController;
