const { Client, GatewayIntentBits, SlashCommandBuilder, REST, Routes } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const commands = [
  new SlashCommandBuilder().setName('ping').setDescription('Verifica se o bot está online'),
  new SlashCommandBuilder().setName('ajuda').setDescription('Mostra os comandos'),
  new SlashCommandBuilder().setName('regras').setDescription('Mostra as regras do servidor'),
  new SlashCommandBuilder().setName('servidor').setDescription('Informações do servidor')
];

client.once('ready', async () => {
  console.log(`PG2 BOT online como ${client.user.tag}`);

  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

  await rest.put(
    Routes.applicationCommands(client.user.id),
    { body: commands.map(command => command.toJSON()) }
  );
});

client.on('guildMemberAdd', member => {
  const channel = member.guild.channels.cache.find(
    channel => channel.name === 'chegada'
  );

  if (channel) channel.send(`Bem-vindo(a), ${member}! 🏍️`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('Pong! 🏓 PG2 BOT está online!');
  }

  if (interaction.commandName === 'ajuda') {
    await interaction.reply('Comandos: /ping, /ajuda, /regras e /servidor');
  }

  if (interaction.commandName === 'regras') {
    await interaction.reply('Respeite todos os membros e siga as regras do BONDE PG2!');
  }

  if (interaction.commandName === 'servidor') {
    await interaction.reply(`Você está no servidor ${interaction.guild.name}!`);
  }
});

client.login(process.env.DISCORD_TOKEN);
