const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Set up Socket.io connections
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // Listen for 'danmaku' events from sender clients
    socket.on('send_danmaku', (msg) => {
        console.log('Received danmaku:', msg);
        // Broadcast the 'danmaku' event to all connected clients (specifically for the display terminal)
        io.emit('receive_danmaku', msg);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Sender URL: http://localhost:${PORT}/index.html`);
    console.log(`Display URL: http://localhost:${PORT}/display.html`);
});
