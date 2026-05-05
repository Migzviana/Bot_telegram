const { Telegraf, Markup } = require('telegraf');
const express = require('express');
const fs = require('fs')
const path = require('path')
require('dotenv').config();

const videoPath = path.resolve(__dirname, 'video.mp4')
const BOT_TOKEN = process.env.BOT_TOKEN;
const GRUPO_LINK = process.env.GRUPO_LINK;

const MODO_TESTE = true;

const bot = new Telegraf(BOT_TOKEN);
const app = express();

app.use(express.json());

bot.start(async (ctx) => {
  try {
    console.log('Caminho:', videoPath);
    console.log('Arquivo existe?', fs.existsSync(videoPath));

    await ctx.replyWithVideo(
      { source: fs.createReadStream(videoPath) },
      {
        caption: '🔥 Acesso exclusivo disponível\n\nClique abaixo para entrar:',
        reply_markup: {
          inline_keyboard: [
            [{ text: 'Comprar acesso ao VIP - R$10', callback_data: 'comprar' }]
          ]
        }
      }
    );

  } catch (err) {
    console.error('Erro ao enviar vídeo:', err);
    await ctx.reply('Erro ao carregar vídeo.');
  }
});

bot.action('comprar', async (ctx) => {
  const userId = ctx.from.id;

  try {
    await ctx.answerCbQuery();

    await ctx.reply('🔄 Processando...');

    if (MODO_TESTE) {
      console.log(`Simulando pagamento para user ${userId}`);

      setTimeout(async () => {
        await bot.telegram.sendMessage(
          userId,
          `✅ Pagamento confirmado (TESTE)\n\nAqui está seu acesso:\n${GRUPO_LINK}`
        );
      }, 2000);

    } else {
      await ctx.reply('⚠️ Modo real ainda não configurado.');
    }

  } catch (err) {
    console.error('Erro no botão:', err);
    ctx.reply('Erro ao processar.');
  }
});

app.post('/webhook', (req, res) => {
  console.log('Webhook recebido:', req.body);
  res.sendStatus(200);
});

bot.launch()
  .then(() => console.log('Bot iniciado'))
  .catch(err => console.error('Erro ao iniciar bot:', err));

app.listen(process.env.PORT, () => {
  console.log('Servidor rodando na porta 3000');
});