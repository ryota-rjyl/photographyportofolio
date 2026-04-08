const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const requireAuth = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1e6) + ext);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/jpeg|jpg|png|webp/.test(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error('Hanya file gambar (jpg, png, webp)'));
  },
});

const mapRow = (r) => ({
  id: r.id, title: r.title, category: r.category,
  description: r.description, fullDescription: r.full_description,
  imagePath: r.image_path ? `http://localhost:5000/uploads/${r.image_path}` : null,
  details: { camera: r.camera, lens: r.lens, settings: r.settings, location: r.location },
  createdAt: r.created_at,
});

// GET /api/gallery
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let rows;
    if (category && category !== 'All') {
      [rows] = await pool.execute('SELECT * FROM gallery WHERE category = ? ORDER BY id DESC', [category]);
    } else {
      [rows] = await pool.execute('SELECT * FROM gallery ORDER BY id DESC');
    }
    res.json({ success: true, data: rows.map(mapRow) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch gallery.' });
  }
});

// GET /api/gallery/categories
router.get('/categories', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT DISTINCT category FROM gallery ORDER BY category ASC');
    res.json({ success: true, data: ['All', ...rows.map((r) => r.category)] });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch categories.' });
  }
});

// GET /api/gallery/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, error: 'Not found.' });
    res.json({ success: true, data: mapRow(rows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch item.' });
  }
});

// POST /api/gallery
router.post('/', requireAuth, upload.single('image'), async (req, res) => {
  const { title, category, description, full_description, camera, lens, settings, location } = req.body;
  if (!title || !category || !description)
    return res.status(400).json({ success: false, error: 'Title, category, dan description wajib diisi.' });
  const imagePath = req.file ? req.file.filename : null;
  try {
    const [result] = await pool.execute(
      `INSERT INTO gallery (title, category, description, full_description, camera, lens, settings, location, image_path)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, category, description, full_description || '', camera || null, lens || null, settings || null, location || null, imagePath]
    );
    const [rows] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, data: mapRow(rows[0]) });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to save.' });
  }
});

// PUT /api/gallery/:id — edit foto (tanpa ganti gambar, atau dengan gambar baru)
router.put('/:id', requireAuth, upload.single('image'), async (req, res) => {
  const { title, category, description, full_description, camera, lens, settings, location } = req.body;
  if (!title || !category || !description)
    return res.status(400).json({ success: false, error: 'Title, category, dan description wajib diisi.' });

  try {
    const [existing] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [req.params.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, error: 'Not found.' });

    let imagePath = existing[0].image_path; // keep existing image by default

    if (req.file) {
      // Hapus foto lama jika ada
      if (imagePath) {
        const oldFile = path.join(__dirname, '../uploads', imagePath);
        if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
      }
      imagePath = req.file.filename;
    }

    await pool.execute(
      `UPDATE gallery SET title=?, category=?, description=?, full_description=?, camera=?, lens=?, settings=?, location=?, image_path=? WHERE id=?`,
      [title, category, description, full_description || '', camera || null, lens || null, settings || null, location || null, imagePath, req.params.id]
    );
    const [rows] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [req.params.id]);
    res.json({ success: true, data: mapRow(rows[0]) });
  } catch (err) {
    console.error('[Gallery PUT]', err.message);
    res.status(500).json({ success: false, error: 'Failed to update.' });
  }
});

// DELETE /api/gallery/:id
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT image_path FROM gallery WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, error: 'Not found.' });
    if (rows[0].image_path) {
      const filePath = path.join(__dirname, '../uploads', rows[0].image_path);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await pool.execute('DELETE FROM gallery WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to delete.' });
  }
});

module.exports = router;
