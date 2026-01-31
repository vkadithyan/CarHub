import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import prisma from './prisma';

dotenv.config();

import authRoutes from './routes/authRoutes';
import carRoutes from './routes/carRoutes';
import chatRoutes from './routes/chatRoutes';
import userRoutes from './routes/userRoutes';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NODE_ENV === 'production' ? process.env.CLIENT_URL : '*',
    credentials: true,
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Test PostgreSQL connection
const testConnection = async () => {
  try {
    const result = await prisma.$queryRaw`SELECT NOW()`;
    console.log('✓ Connected to PostgreSQL');
  } catch (err: any) {
    console.error('✗ PostgreSQL connection failed:', err.message);
    console.error('\nSOLUTION:');
    console.error('1. Ensure DATABASE_URL is set in .env file');
    console.error('2. Example: DATABASE_URL="postgresql://carhub:password@localhost:5432/car_agency?schema=public"');
    console.error('3. Ensure PostgreSQL service is running');
    console.error('4. Run: npx prisma migrate dev --name init');
    process.exit(1);
  }
};

testConnection();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/users', userRoutes);

// Socket.io setup for real-time chat
const activeConnections: Map<string, string> = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('user_connected', (userId: string) => {
    activeConnections.set(userId, socket.id);
    socket.join(`user_${userId}`);
  });

  socket.on('join_conversation', (conversationId: string) => {
    socket.join(`conversation_${conversationId}`);
  });

  socket.on('send_message', (data: any) => {
    const { conversationId, senderId, message } = data;
    io.to(`conversation_${conversationId}`).emit('receive_message', {
      conversationId,
      senderId,
      message,
      timestamp: new Date(),
    });
  });

  socket.on('typing', (data: any) => {
    const { conversationId, userId } = data;
    io.to(`conversation_${conversationId}`).emit('user_typing', { userId });
  });

  socket.on('stop_typing', (data: any) => {
    const { conversationId, userId } = data;
    io.to(`conversation_${conversationId}`).emit('user_stop_typing', { userId });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    activeConnections.forEach((value, key) => {
      if (value === socket.id) {
        activeConnections.delete(key);
      }
    });
  });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
