import { Context } from "grammy";
import { getBalance } from "../services/balance";

const balanceController = async (ctx: Context) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return ctx.reply("Xatolik: ID topilmadi.");

  try {
    const { balance , totalExpense, totalIncome} = await getBalance(telegramId);

    const message = `
💰 Sizning balansingiz:

Daromad: ${totalIncome} so'm
Xarajat: ${totalExpense} so'm
========================
Jami balans: ${balance} so'm
`;

    return ctx.reply(message);
  } catch (err) {
    console.error(err);
    return ctx.reply("Xatolik yuz berdi. Iltimos, keyinroq urinib ko‘ring.");
  }
};

export default balanceController;
