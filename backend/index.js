require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const contactRouter = require('./routes/contact');
const galleryRouter = require('./routes/gallery');
const aboutRouter   = require('./routes/about');
const authRouter    = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS — izinkan localhost:3000 (Next.js) dan localhost:5173 (Vite)
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3000',
  'http://localhost:3000',
  'http://localhost:5173',
];

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) cb(null, true);
    else cb(new Error(`CORS blocked: ${origin}`));
  },
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());

// Serve foto yang diupload
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Buat folder uploads jika belum ada
const fs = require('fs');
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Folder uploads dibuat otomatis.');
}

// Routes
app.use('/api/auth',    authRouter);
app.use('/api/contact', contactRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/about',   aboutRouter);

// Health check
app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  timestamp: new Date().toISOString(),
  database: 'connected',
}));

// 404
app.use((req, res) => res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(`[Error] ${err.message}`);
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, error: 'File terlalu besar. Maksimal 10MB.' });
  }
  res.status(500).json({ success: false, error: err.message || 'Internal server error' });
});

// Test DB connection on startup
const pool = require('./config/db');
pool.query('SELECT 1')
  .then(() => console.log('Database terhubung.'))
  .catch(err => console.error('Database gagal terhubung:', err.message));

app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
