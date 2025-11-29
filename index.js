require('dotenv').config(); // load token from .env
const { Client, GatewayIntentBits } = require('discord.js');

// Create the bot client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,          // basic server info
        GatewayIntentBits.GuildMessages,   // receive messages
        GatewayIntentBits.MessageContent   // read message content (privileged)
    ]
});

// Get token from .env
const token = process.env.DISCORD_TOKEN;

// Runs when the bot is online
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

// Example command
client.on('messageCreate', message => {
    if (message.author.bot) return; // ignore other bots

    if (message.content === '!hello') {
        message.channel.send(`Hello ${message.author.username}, this bot is just for you!`);
    }

    if (message.content === '!ping') {
        message.channel.send('Pong!');
    }
});

// Start the dashboard server
require('./dashboard')(client);

// Log in the bot
client.login(token);
