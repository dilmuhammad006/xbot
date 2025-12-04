import { Context } from "grammy";
import { getUserByTelegramId, registerUser } from "../services/create.user";

const startController = async (ctx: Context) => {
  const telegramId = ctx.from?.id;
  const name = ctx.from?.first_name || "User";

  if (!telegramId) {
    return ctx.reply("Xatolik yuz berdi: Telegram ID topilmadi.");
  }

  const existingUser = await getUserByTelegramId(telegramId);

  if (existingUser) {
    return ctx.reply(
      `Siz allaqachon ro'yxatdan o'tgansiz! Username: ${existingUser.name}`
    );
  }

  const newUser = await registerUser(telegramId, name);

  if (newUser) {
    return ctx.reply(
      `Siz muvaffaqiyatli ro'yxatdan o'tdingiz! ID: ${newUser.id}`
    );
  } else {
    return ctx.reply(
      "Xatolik yuz berdi: foydalanuvchi ro'yxatdan o'tgan bo'lishi mumkin."
    );
  }
};

export default startController;
