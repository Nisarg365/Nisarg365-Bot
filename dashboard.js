module.exports = (client) => {
    const express = require('express');
    const app = express();
    app.use(express.static('dashboard')); // serves index.html, style.css, script.js
    app.use(express.json());

    // Simple API endpoint to check if bot is online
    app.get('/status', (req, res) => {
        res.send({ online: client.isReady() });
    });

    // Example: send a message command from dashboard
    app.post('/send', (req, res) => {
        const { channelId, message } = req.body;
        const channel = client.channels.cache.get(channelId);
        if (channel) {
            channel.send(message);
            res.send({ success: true });
        } else {
            res.send({ success: false, error: 'Channel not found' });
        }
    });

    app.listen(3000, () => console.log('Dashboard running on http://localhost:3000'));
};
