import express from "express";
import bot from "./bot";
const app = express();
app.use(express.json());

app.listen(3000, () => {
  console.log("✅ Bot ishga tushdi");
});
bot.start({
  onStart: (info) => console.log(`✅ Bot ishga tushdi: @${info.username}`),
});
