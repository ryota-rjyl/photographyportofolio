import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function AdminLogin({ onLogin }) {
  const [form, setForm] = React.useState({ username: '', password: '' });
  const [showPw, setShowPw] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('admin_token', data.token);
        localStorage.setItem('admin_username', data.username);
        onLogin(data.token, data.username);
      } else setError(data.error || 'Login gagal.');
    } catch { setError('Tidak bisa terhubung ke server.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-invert flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-12">
          <div className="w-12 h-12 border border-invert/20 flex items-center justify-center mx-auto mb-6">
            <span className="font-serif text-xl text-invert">P</span>
          </div>
          <h1 className="font-serif text-3xl text-invert mb-2">Admin</h1>
          <p className="text-invert/30 text-xs tracking-[0.2em] uppercase">Photography Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[9px] font-medium tracking-[0.25em] uppercase text-invert/30 mb-2">Username</label>
            <input type="text" value={form.username} onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
              required autoFocus
              className="w-full px-0 py-3 bg-transparent border-0 border-b border-invert/15 text-invert text-sm placeholder:text-invert/20 focus:outline-none focus:border-invert/40 transition-colors"
              placeholder="Masukkan username" />
          </div>
          <div>
            <label className="block text-[9px] font-medium tracking-[0.25em] uppercase text-invert/30 mb-2">Password</label>
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                required
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-invert/15 text-invert text-sm placeholder:text-invert/20 focus:outline-none focus:border-invert/40 transition-colors pr-8"
                placeholder="••••••••" />
              <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-0 top-1/2 -translate-y-1/2 text-invert/25 hover:text-invert/60 transition">
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-xs border-l-2 border-red-400 pl-3">{error}</p>}

          <button type="submit" disabled={loading}
            className="w-full border border-invert/20 text-invert/70 py-3.5 text-[11px] font-medium tracking-[0.25em] uppercase hover:border-invert/50 hover:text-invert transition disabled:opacity-40 mt-4">
            {loading ? 'Memuat...' : 'Masuk'}
          </button>
        </form>

        <p className="text-center mt-8">
          <a href="/" className="text-invert/20 text-[10px] tracking-[0.2em] uppercase hover:text-invert/40 transition">← Kembali ke site</a>
        </p>
      </div>
    </div>
  );
}
