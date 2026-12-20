const TelegramBot = require('node-telegram-bot-api');
const token = '9119879398:AAFc6DHaMjyn_w24XzcaY48fOQG5KxzfbAM';
const bot = new TelegramBot(token, { polling: true });

bot.onText(//start/, (msg) => {
const chatId = msg.chat.id;
bot.sendMessage(chatId, 'Bot ដំណើរការហើយ!');
});
