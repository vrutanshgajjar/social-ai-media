 import 'dotenv/config';
import express from 'express';
import http from 'http';
import { Server as SocketIO } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';

import { connectDB } from './config/db.js';

import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import postRoutes from './routes/posts.js';
import feedRoutes from './routes/feed.js';
import followRoutes from './routes/follow.js';
import convoRoutes from './routes/conversations.js';
import messageRoutes from './routes/messages.js';
import generateRoutes from './routes/generate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new SocketIO(server, {
  cors: { origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173'] }
});

// attach io to requests for message route notifications
app.use((req, _res, next) => { req.io = io; next(); });

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173'], credentials: true }));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/follow', followRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/conversations', convoRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/generate', generateRoutes);

// sockets
io.on('connection', (socket) => {
  socket.on('conversation:join', (conversationId) => {
    socket.join(conversationId);
  });
  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 5000;
await connectDB(process.env.MONGO_URI);
server.listen(PORT, () => console.log(`🚀 API & sockets on http://localhost:${PORT}`));
