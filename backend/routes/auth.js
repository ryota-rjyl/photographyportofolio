const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const requireAuth = require('../middleware/auth');

// POST /api/auth/login — login pakai email
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email dan password wajib diisi.' });
  }

  // Validasi format email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Format email tidak valid.' });
  }

  try {
    const [rows] = await pool.execute(
      'SELECT * FROM admins WHERE email = ?',
      [email.toLowerCase().trim()]
    );

    if (rows.length === 0) {
      return res.status(401).json({ success: false, error: 'Email atau password salah.' });
    }

    const admin = rows[0];
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Email atau password salah.' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    console.log(`[Auth] Login berhasil: ${admin.email}`);
    res.json({ success: true, token, username: admin.username, email: admin.email });

  } catch (err) {
    console.error('[Auth] Error:', err.message);
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

// POST /api/auth/change-password — ganti password (harus login dulu)
router.post('/change-password', requireAuth, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, error: 'Semua field wajib diisi.' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, error: 'Password baru minimal 6 karakter.' });
  }

  try {
    const [rows] = await pool.execute('SELECT * FROM admins WHERE id = ?', [req.admin.id]);
    const admin = rows[0];

    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Password lama salah.' });
    }

    const hashed = await bcrypt.hash(newPassword, 12);
    await pool.execute('UPDATE admins SET password = ? WHERE id = ?', [hashed, admin.id]);

    res.json({ success: true, message: 'Password berhasil diubah.' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

// POST /api/auth/change-email — ganti email (harus login dulu)
router.post('/change-email', requireAuth, async (req, res) => {
  const { newEmail, password } = req.body;

  if (!newEmail || !password) {
    return res.status(400).json({ success: false, error: 'Semua field wajib diisi.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(newEmail)) {
    return res.status(400).json({ success: false, error: 'Format email tidak valid.' });
  }

  try {
    const [rows] = await pool.execute('SELECT * FROM admins WHERE id = ?', [req.admin.id]);
    const admin = rows[0];

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Password salah.' });
    }

    const [existing] = await pool.execute(
      'SELECT id FROM admins WHERE email = ? AND id != ?',
      [newEmail.toLowerCase().trim(), admin.id]
    );
    if (existing.length > 0) {
      return res.status(400).json({ success: false, error: 'Email sudah dipakai.' });
    }

    await pool.execute(
      'UPDATE admins SET email = ? WHERE id = ?',
      [newEmail.toLowerCase().trim(), admin.id]
    );
    res.json({ success: true, message: 'Email berhasil diubah.' });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

// GET /api/auth/me — cek token masih valid
router.get('/me', requireAuth, (req, res) => {
  res.json({ success: true, username: req.admin.username, email: req.admin.email });
});

module.exports = router;
