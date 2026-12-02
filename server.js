require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { connectDB } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth');
const expRoutes = require('./routes/experiences');
const projRoutes = require('./routes/projects');
const uploadRoutes = require('./routes/uploads');
const msgRoutes = require('./routes/messages');
const settingsRoutes = require('./routes/settings');

const app = express();

// Allow frontend (local + deployed)
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:8080',
  'http://localhost:4000',
  'http://localhost:3000',
  'https://saud-saeed.vercel.app',
  'https://portfolio-web-saud-saeed.vercel.app',
  'https://admin-panal-portfolio-saud-saeed.vercel.app',
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || origin.startsWith('http://localhost:')) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'admin-password'],
    credentials: true,
  })
);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(express.json());
app.use(morgan('dev'));

// serve uploaded static files
app.use('/api/v1/uploads', express.static(path.join(__dirname, 'public/uploads')));

// normal routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/experiences', expRoutes);
app.use('/api/v1/projects', projRoutes);
app.use('/api/v1/uploads', uploadRoutes);
app.use('/api/v1/messages', msgRoutes);
app.use('/api/v1/settings', settingsRoutes);

// admin routes
app.use('/api/v1/admin/experiences', require('./routes/admin/experiences'));
app.use('/api/v1/admin/projects', require('./routes/admin/projects'));
app.use('/api/v1/admin/settings', require('./routes/admin/settings'));
app.use('/api/v1/admin/uploads', require('./routes/admin/uploads'));
app.use('/api/v1/admin/users', require('./routes/admin/users'));

// health
app.get('/api/v1/health', (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    ok: dbReady,
    db: dbReady ? 'connected' : 'disconnected',
    time: new Date(),
  });
});

// error handler must be last
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();
