import { Context } from "grammy";
import { addExpense } from "../services/use.money.js";
import { expenseSessions } from "../core/session.js";

const expenseController = async (ctx: Context) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return ctx.reply("Xatolik: ID topilmadi.");

  const text = ctx.message?.text?.trim();
  if (!text) return;

  const session = expenseSessions.get(telegramId);
  if (!session) return;

  if (session.step === "amount") {
    const amount = Number(text);
    if (isNaN(amount)) return ctx.reply("Iltimos, raqam kiriting.");
    session.amount = amount;
    session.step = "type";
    expenseSessions.set(telegramId, session);
    return ctx.reply(
      "Xarajat turini kiriting (misol: oziq-ovqat, transport, boshqa):"
    );
  }

  if (session.step === "type") {
    const type = text;
    const amount = session.amount!;
    const newExpense = await addExpense(telegramId, amount, type);
    expenseSessions.delete(telegramId);
    return ctx.reply(
      `✅ Xarajat saqlandi: ${newExpense.amount} so'm (${newExpense.type})`
    );
  }
};

export default expenseController;
