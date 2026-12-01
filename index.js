const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(3000);

const SERVER_IP = 'vero.battlecore.org';
const BOT_NAME = 'AFK_Bot'; 
const BOT_PASSWORD = '123456';

function createBot() {
  const bot = mineflayer.createBot({
    host: SERVER_IP,
    username: BOT_NAME
  });

  bot.on('spawn', () => {
    setTimeout(() => {
      bot.chat(`/register ${BOT_PASSWORD} ${BOT_PASSWORD}`);
    }, 3000);

    setTimeout(() => {
      bot.chat(`/login ${BOT_PASSWORD}`);
    }, 6000);

    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => setTimeout(createBot, 5000));
  bot.on('error', (err) => console.log(err));
}

createBot();
