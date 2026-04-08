const express = require('express');
const router = express.Router();
const pool = require('../config/db');

function validateContactForm({ name, email, subject, message }) {
  const errors = [];
  if (!name || name.trim().length < 2)
    errors.push('Name must be at least 2 characters.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.push('A valid email is required.');
  if (!subject || subject.trim().length < 3)
    errors.push('Subject must be at least 3 characters.');
  if (!message || message.trim().length < 10)
    errors.push('Message must be at least 10 characters.');
  return errors;
}

// POST /api/contact
router.post('/', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  const errors = validateContactForm({ name, email, subject, message });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)`,
      [name.trim(), email.trim(), phone?.trim() || null, subject.trim(), message.trim()]
    );

    console.log(`[Contact] Pesan baru dari ${name} <${email}> (id: ${result.insertId})`);

    return res.status(201).json({
      success: true,
      message: 'Your message has been received! I will get back to you soon.',
    });
  } catch (err) {
    console.error('[Contact] DB error:', err.message);
    return res.status(500).json({ success: false, error: 'Failed to save message.' });
  }
});

// GET /api/contact/messages
router.get('/messages', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM messages ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('[Contact] DB error:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch messages.' });
  }
});

// PATCH /api/contact/messages/:id/read
router.patch('/messages/:id/read', async (req, res) => {
  try {
    await pool.execute('UPDATE messages SET is_read = 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to update message.' });
  }
});

module.exports = router;
