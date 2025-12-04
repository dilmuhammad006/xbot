import { Context } from "grammy";
import { getDailyReport } from "../services/report.js";

const reportController = async (ctx: Context) => {
  const telegramId = ctx.from?.id;
  if (!telegramId) return ctx.reply("Xatolik: ID topilmadi.");

  try {
    const today = new Date().toISOString().split("T")[0];
    const report = await getDailyReport(telegramId, today);

    let message = `📅 Bugungi hisobotingiz (${today}):\n\n`;

    if (report.income.length) {
      message += `💵 Daromadlar:\n`;
      report.income.forEach((i) => {
        message += `- ${i.type}: ${i.amount} so'm\n`;
      });
    } else message += `💵 Daromadlar: yo'q\n`;

    if (report.expense.length) {
      message += `\n💸 Xarajatlar:\n`;
      report.expense.forEach((e) => {
        message += `- ${e.type}: ${e.amount} so'm\n`;
      });
    } else message += `💸 Xarajatlar: yo'q\n`;

    message += `\n========================\n`;
    message += `Jami daromad: ${report.totalIncome} so'm\n`;
    message += `Jami xarajat: ${report.totalExpense} so'm\n`;
    message += `Balans: ${report.balance} so'm`;

    return ctx.reply(message);
  } catch (err) {
    console.error(err);
    return ctx.reply("Xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.");
  }
};

export default reportController;
