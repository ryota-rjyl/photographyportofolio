/**
 * Jalankan sekali untuk buat akun admin pertama:
 *   node scripts/setup-admin.js
 *
 * Username, email & password diambil dari .env:
 *   ADMIN_USERNAME=adminportofolio
 *   ADMIN_EMAIL=admin@example.com
 *   ADMIN_PASSWORD=GantiPasswordIni123!
 */
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function setup() {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const email    = process.env.ADMIN_EMAIL    || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  if (!email.includes('@')) {
    console.error('ADMIN_EMAIL tidak valid. Periksa file .env kamu.');
    process.exit(1);
  }

  if (password.length < 6) {
    console.error('Password minimal 6 karakter. Ubah ADMIN_PASSWORD di .env');
    process.exit(1);
  }

  try {
    const hashed = await bcrypt.hash(password, 12);

    await pool.execute(
      `INSERT INTO admins (username, email, password)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE
         username = VALUES(username),
         password = VALUES(password)`,
      [username, email, hashed]
    );

    console.log('✅ Admin berhasil dibuat / diperbarui!');
    console.log('   Username :', username);
    console.log('   Email    :', email);
    console.log('   Password :', password);
    console.log('⚠️  Segera ganti password setelah login pertama!');
  } catch (err) {
    console.error('❌ Gagal:', err.message);
  } finally {
    process.exit(0);
  }
}

setup();
