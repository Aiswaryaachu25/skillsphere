const socketIO = require('socket.io');

const initializeSocket = (server) => {
  const io = socketIO(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  // Store online users
  const onlineUsers = new Map();

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // User joins their personal room
    socket.on('join', (userId) => {
      socket.join(userId);
      onlineUsers.set(userId, socket.id);
      io.emit('onlineUsers', Array.from(onlineUsers.keys()));
      console.log(`User ${userId} joined`);
    });

    // User joins a conversation room
    socket.on('joinConversation', (conversationId) => {
      socket.join(conversationId);
    });

    // Leave conversation room
    socket.on('leaveConversation', (conversationId) => {
      socket.leave(conversationId);
    });

    // Typing indicator
    socket.on('typing', ({ conversationId, userId }) => {
      socket.to(conversationId).emit('userTyping', { userId });
    });

    // Stop typing
    socket.on('stopTyping', ({ conversationId, userId }) => {
      socket.to(conversationId).emit('userStoppedTyping', { userId });
    });

    // Message read receipt
    socket.on('messageRead', ({ conversationId, userId }) => {
      socket.to(conversationId).emit('messageRead', { userId });
    });

    // Disconnect
    socket.on('disconnect', () => {
      onlineUsers.forEach((socketId, userId) => {
        if (socketId === socket.id) {
          onlineUsers.delete(userId);
        }
      });
      io.emit('onlineUsers', Array.from(onlineUsers.keys()));
      console.log('User disconnected:', socket.id);
    });
  });

  return io;
};

module.exports = initializeSocket;