require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const contentRoutes = require('./routes/contentRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();

// ── Middleware ────────────────────────────────────────────────
const origins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: origins.length ? origins : true, // true = reflect request origin (dev)
    credentials: true,
  })
);
app.use(express.json());

// ── Health check ──────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    name: 'My Skill API',
    status: 'ok',
    docs: '/api/health',
    time: new Date().toISOString(),
  });
});
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// ── Routes ────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/contents', contentRoutes);
app.use('/api/bookmarks', bookmarkRoutes);

// ── Errors ────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 My Skill API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  });

module.exports = app;
