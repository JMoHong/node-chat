const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// static file serving (public)
app.use(express.static(path.join(__dirname, 'public')));

// socket connect
io.on('connection', (socket) => {
  console.log('user connected:', socket.id);

  // client chat message
  socket.on('chat-message', (msg) => {
    io.emit('chat-message', {
      id: socket.id.slice(0, 4),
      text: msg,
    });
  });

  socket.on('disconnect', () => {
    console.log('user disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`server listening on http://localhost:${PORT}`);
});
