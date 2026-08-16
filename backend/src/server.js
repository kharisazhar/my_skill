require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const contentRoutes = require('./routes/contentRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');
const { notFound, errorHandler } = require('./middleware/error');
const swaggerUi = require('swagger-ui-express');
const openapiSpec = require('./docs/openapi');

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
    docs: '/api/docs',
    time: new Date().toISOString(),
  });
});
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// ── API docs (Swagger UI) ─────────────────────────────────────
app.get('/api/openapi.json', (req, res) => res.json(openapiSpec));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec, { customSiteTitle: 'My Skill API — Docs' }));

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
    // Bind to 0.0.0.0 so container platforms (Railway, Render, etc.) can route
    // to the app over IPv4 — Node's default host binds IPv6-only and 502s there.
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 My Skill API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to start server:', err.message);
    process.exit(1);
  });

module.exports = app;
