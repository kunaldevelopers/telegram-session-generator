require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { TelegramClient } = require('telegram');
const { StringSession } = require('telegram/sessions');
const qrcode = require('qrcode');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const port = 4390;

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Setup Telegram Client
const apiId = parseInt(process.env.API_ID);
const apiHash = process.env.API_HASH;
const session = new StringSession("");

io.on('connection', (socket) => {
    console.log('Client connected');

    socket.on('start-login', async () => {
        const client = new TelegramClient(session, apiId, apiHash, {
            connectionRetries: 5,
        });

        try {
            await client.connect();

            await client.signInUserWithQrCode(
                { apiId, apiHash },
                {
                    qrCode: async (code) => {
                        const qrData = code.token.toString('base64url');
                        const url = `tg://login?token=${qrData}`;
                        const qrImage = await qrcode.toDataURL(url);
                        socket.emit('qr', qrImage);
                        console.log('QR Generated');
                    },
                    onError: (err) => {
                        console.error('Telegram Error:', err);
                        socket.emit('error', err.message);
                        return true;
                    },
                }
            );

            const sessionString = client.session.save();
            fs.appendFileSync('sessions.txt', `Session: ${sessionString}\n---\n`);
            socket.emit('success', 'Logged in successfully! Session saved.');
            console.log('Session saved');

            await client.disconnect();
        } catch (error) {
            console.error('Login error:', error);
            socket.emit('error', 'Login failed: ' + error.message);
        }
    });
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
