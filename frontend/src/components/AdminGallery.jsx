import React from 'react';
import { Camera, Trash2, Upload, X, CheckCircle, AlertCircle, LogOut, Settings, Eye, EyeOff, Sun, Moon, Edit2, Save, RotateCcw } from 'lucide-react';
import AdminLogin from './AdminLogin';

const API = 'http://localhost:5000';

export default function AdminGallery({ dark, toggleDark }) {
  const [token, setToken] = React.useState(() => localStorage.getItem('admin_token'));
  const [username, setUsername] = React.useState(() => localStorage.getItem('admin_username') || '');
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [submitting, setSubmitting] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [preview, setPreview] = React.useState(null);
  const [showSettings, setShowSettings] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [editingItem, setEditingItem] = React.useState(null); // item being edited
  const [editPreview, setEditPreview] = React.useState(null);
  const fileRef = React.useRef(null);
  const editFileRef = React.useRef(null);

  const emptyForm = { title: '', category: '', customCategory: '', description: '', full_description: '', camera: '', lens: '', settings: '', location: '', image: null };
  const [form, setForm] = React.useState(emptyForm);
  const [pwForm, setPwForm] = React.useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [unForm, setUnForm] = React.useState({ newUsername: '', password: '' });
  const [showPw, setShowPw] = React.useState({ current: false, new: false, confirm: false });
  const [settingsLoading, setSettingsLoading] = React.useState(false);

  const defaultCategories = ['Portrait', 'Lifestyle', 'Commercial', 'Wedding', 'Street', 'Nature'];
  const authHeaders = { 'Authorization': `Bearer ${token}` };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchItems = () => {
    setLoading(true);
    fetch(`${API}/api/gallery`)
      .then(r => r.json())
      .then(d => { setItems(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  React.useEffect(() => {
    if (!token) return;
    fetch(`${API}/api/auth/me`, { headers: authHeaders })
      .then(r => r.json())
      .then(d => { if (!d.success) handleLogout(); else fetchItems(); })
      .catch(() => handleLogout());
  }, [token]);

  const handleLogin = (t, u) => { setToken(t); setUsername(u); };
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_username');
    setToken(null); setUsername('');
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' && files[0]) {
      setForm(p => ({ ...p, image: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setForm(p => ({ ...p, [name]: value }));
    }
  };

  const handleEditChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' && files[0]) {
      setEditingItem(p => ({ ...p, _newImage: files[0] }));
      setEditPreview(URL.createObjectURL(files[0]));
    } else {
      setEditingItem(p => ({ ...p, [name]: value }));
    }
  };

  // ── Add new photo ──
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData();
    const cat = form.category === '__custom__' ? form.customCategory : form.category;
    fd.append('title', form.title); fd.append('category', cat);
    fd.append('description', form.description); fd.append('full_description', form.full_description);
    fd.append('camera', form.camera); fd.append('lens', form.lens);
    fd.append('settings', form.settings); fd.append('location', form.location);
    if (form.image) fd.append('image', form.image);
    try {
      const res = await fetch(`${API}/api/gallery`, { method: 'POST', headers: authHeaders, body: fd });
      const data = await res.json();
      if (data.success) {
        showToast('Foto berhasil ditambahkan!');
        setForm(emptyForm); setPreview(null);
        if (fileRef.current) fileRef.current.value = '';
        fetchItems();
      } else showToast(data.error || 'Gagal.', 'error');
    } catch { showToast('Tidak bisa terhubung ke server.', 'error'); }
    finally { setSubmitting(false); }
  };

  // ── Save edit ──
  const handleSaveEdit = async () => {
    if (!editingItem) return;
    setSubmitting(true);
    const fd = new FormData();
    const cat = editingItem.category === '__custom__' ? editingItem.customCategory : editingItem.category;
    fd.append('title', editingItem.title); fd.append('category', cat);
    fd.append('description', editingItem.description); fd.append('full_description', editingItem.fullDescription || '');
    fd.append('camera', editingItem.details?.camera || ''); fd.append('lens', editingItem.details?.lens || '');
    fd.append('settings', editingItem.details?.settings || ''); fd.append('location', editingItem.details?.location || '');
    if (editingItem._newImage) fd.append('image', editingItem._newImage);
    try {
      const res = await fetch(`${API}/api/gallery/${editingItem.id}`, { method: 'PUT', headers: authHeaders, body: fd });
      const data = await res.json();
      if (data.success) {
        showToast('Foto berhasil diupdate!');
        setEditingItem(null); setEditPreview(null);
        fetchItems();
      } else showToast(data.error || 'Gagal update.', 'error');
    } catch { showToast('Server error.', 'error'); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus foto ini?')) return;
    try {
      const res = await fetch(`${API}/api/gallery/${id}`, { method: 'DELETE', headers: authHeaders });
      const data = await res.json();
      if (data.success) { showToast('Foto dihapus.'); if (editingItem?.id === id) setEditingItem(null); fetchItems(); }
      else showToast(data.error, 'error');
    } catch { showToast('Gagal menghapus.', 'error'); }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) { showToast('Password tidak cocok.', 'error'); return; }
    if (pwForm.newPassword.length < 6) { showToast('Minimal 6 karakter.', 'error'); return; }
    setSettingsLoading(true);
    try {
      const res = await fetch(`${API}/api/auth/change-password`, {
        method: 'POST', headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword }),
      });
      const data = await res.json();
      if (data.success) { showToast('Password berhasil diubah! Silakan login ulang.'); setTimeout(handleLogout, 2000); }
      else showToast(data.error, 'error');
    } catch { showToast('Server error.', 'error'); }
    finally { setSettingsLoading(false); }
  };

  const handleChangeUsername = async (e) => {
    e.preventDefault();
    setSettingsLoading(true);
    try {
      const res = await fetch(`${API}/api/auth/change-username`, {
        method: 'POST', headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify(unForm),
      });
      const data = await res.json();
      if (data.success) { showToast('Username berhasil diubah! Silakan login ulang.'); setTimeout(handleLogout, 2000); }
      else showToast(data.error, 'error');
    } catch { showToast('Server error.', 'error'); }
    finally { setSettingsLoading(false); }
  };

  if (!token) return <AdminLogin onLogin={handleLogin} />;

  // Category counts
  const countMap = items.reduce((acc, i) => { acc[i.category] = (acc[i.category] || 0) + 1; return acc; }, {});
  const categories = ['All', ...new Set(items.map(i => i.category))];
  const filteredItems = activeCategory === 'All' ? items : items.filter(i => i.category === activeCategory);

  const inp = "w-full px-3 py-2.5 bg-surface border border-theme text-theme text-sm placeholder:text-theme-3 focus:outline-none focus:border-theme-2 transition-colors font-light";
  const lbl = "block text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 mb-1.5";

  return (
    <div className="min-h-screen bg-theme">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-5 py-3.5 text-white text-sm shadow-xl ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-600'}`}>
          {toast.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle size={17} />}
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="bg-invert sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-invert/80 border border-invert/20 flex items-center justify-center">
              <Camera size={12} className="text-invert" />
            </div>
            <span className="font-serif text-base text-invert">Admin</span>
            <span className="text-invert/30 text-xs hidden sm:block">· {username}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="/" className="text-invert/40 text-[11px] tracking-[0.15em] uppercase hover:text-invert/70 transition hidden sm:block">← Site</a>
            <button onClick={toggleDark} className="w-8 h-8 flex items-center justify-center text-invert/40 hover:text-invert/80 transition" title="Toggle theme">
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={() => setShowSettings(p => !p)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.15em] uppercase border transition-all ${showSettings ? 'border-invert/40 text-invert/80' : 'border-invert/15 text-invert/40 hover:border-invert/30 hover:text-invert/70'}`}>
              <Settings size={12} /><span className="hidden sm:block">Akun</span>
            </button>
            <button onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.15em] uppercase border border-invert/15 text-invert/40 hover:border-red-400/50 hover:text-red-400 transition-all">
              <LogOut size={12} /><span className="hidden sm:block">Keluar</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Settings panel */}
        {showSettings && (
          <div className="bg-surface border border-theme p-6 sm:p-8 mb-8">
            <h2 className="font-serif text-xl text-theme mb-8 flex items-center gap-2"><Settings size={18} className="text-theme-3" /> Pengaturan Akun</h2>
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 mb-5 pb-2 border-b border-theme">Ganti Password</p>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  {[['current','Password Lama','currentPassword'],['new','Password Baru','newPassword'],['confirm','Konfirmasi','confirmPassword']].map(([k,l,f]) => (
                    <div key={k}>
                      <label className={lbl}>{l}</label>
                      <div className="relative">
                        <input type={showPw[k] ? 'text' : 'password'} value={pwForm[f]} onChange={e => setPwForm(p => ({ ...p, [f]: e.target.value }))} required className={inp + ' pr-10'} placeholder="••••••••" />
                        <button type="button" onClick={() => setShowPw(p => ({ ...p, [k]: !p[k] }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-theme-3 hover:text-theme transition">
                          {showPw[k] ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button type="submit" disabled={settingsLoading} className="w-full bg-invert text-invert py-2.5 text-[11px] tracking-[0.2em] uppercase hover:opacity-85 transition disabled:opacity-40">
                    {settingsLoading ? 'Menyimpan...' : 'Ubah Password'}
                  </button>
                </form>
              </div>
              <div>
                <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 mb-5 pb-2 border-b border-theme">Ganti Username</p>
                <form onSubmit={handleChangeUsername} className="space-y-4">
                  <div><label className={lbl}>Username Baru</label><input type="text" value={unForm.newUsername} onChange={e => setUnForm(p => ({ ...p, newUsername: e.target.value }))} required className={inp} placeholder="Username baru" /></div>
                  <div><label className={lbl}>Konfirmasi Password</label><input type="password" value={unForm.password} onChange={e => setUnForm(p => ({ ...p, password: e.target.value }))} required className={inp} placeholder="••••••••" /></div>
                  <button type="submit" disabled={settingsLoading} className="w-full bg-invert text-invert py-2.5 text-[11px] tracking-[0.2em] uppercase hover:opacity-85 transition disabled:opacity-40">
                    {settingsLoading ? 'Menyimpan...' : 'Ubah Username'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Main grid */}
        <div className="grid lg:grid-cols-[1fr_420px] gap-10">

          {/* LEFT — category overview + list */}
          <div>
            {/* Category tabs with count */}
            <div className="mb-8">
              <p className="text-[9px] font-medium tracking-[0.25em] uppercase text-theme-3 mb-4">
                Filter Kategori · {items.length} foto total
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => {
                  const count = cat === 'All' ? items.length : (countMap[cat] || 0);
                  const active = activeCategory === cat;
                  return (
                    <button key={cat} onClick={() => setActiveCategory(cat)}
                      className={`flex items-center gap-2 px-3 py-2 text-[10px] font-medium tracking-[0.15em] uppercase border transition-all ${active ? 'bg-invert text-invert border-invert' : 'border-theme text-theme-3 hover:text-theme hover:border-theme-2 bg-surface'}`}>
                      <span>{cat}</span>
                      <span className={`font-mono text-[9px] px-1.5 py-0.5 ${active ? 'bg-white/15' : 'bg-border'}`}
                        style={active ? { background: 'rgba(255,255,255,0.15)', color: 'var(--invert-text)' } : {}}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Photo list */}
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {loading && [...Array(4)].map((_, i) => (
                <div key={i} className="h-20 bg-surface animate-pulse"></div>
              ))}

              {!loading && filteredItems.length === 0 && (
                <div className="py-16 text-center border border-dashed border-theme">
                  <Camera className="text-theme-3 mx-auto mb-3" size={28} />
                  <p className="text-theme-3 text-sm">
                    {activeCategory === 'All' ? 'Belum ada foto.' : `Tidak ada foto di "${activeCategory}".`}
                  </p>
                </div>
              )}

              {filteredItems.map(item => {
                const isEditing = editingItem?.id === item.id;
                return (
                  <div key={item.id}
                    className={`flex gap-3 p-3 border transition-all ${isEditing ? 'border-theme-2 bg-surface' : 'border-theme hover:border-theme-2 bg-theme'}`}>
                    {/* Thumbnail */}
                    <div className="w-16 h-16 flex-shrink-0 overflow-hidden bg-surface border border-theme">
                      {item.imagePath
                        ? <img src={item.imagePath} alt={item.title} className="w-full h-full object-cover" />
                        : <div className="w-full h-full flex items-center justify-center"><Camera className="text-theme-3" size={18} /></div>
                      }
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-theme text-sm truncate leading-tight">{item.title}</p>
                      <span className="inline-block text-[9px] tracking-[0.15em] uppercase text-theme-3 border border-theme px-1.5 py-0.5 mt-1 font-mono">{item.category}</span>
                      <p className="text-theme-3 text-xs mt-1 truncate font-light">{item.description}</p>
                    </div>
                    {/* Actions */}
                    <div className="flex flex-col gap-1 flex-shrink-0">
                      <button onClick={() => { setEditingItem({ ...item, details: item.details || {}, category: item.category }); setEditPreview(null); }}
                        className={`p-2 border transition-all ${isEditing ? 'border-theme-2 text-theme' : 'border-theme text-theme-3 hover:text-theme hover:border-theme-2'}`}>
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 border border-theme text-theme-3 hover:border-red-400 hover:text-red-400 transition-all">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — Add/Edit form */}
          <div>
            {/* Edit panel */}
            {editingItem ? (
              <div className="bg-surface border border-theme-2 p-6">
                <div className="flex items-center justify-between mb-6">
                  <p className="font-serif text-lg text-theme">Edit Foto</p>
                  <button onClick={() => { setEditingItem(null); setEditPreview(null); }}
                    className="text-theme-3 hover:text-theme transition p-1"><X size={18} /></button>
                </div>

                {/* Edit photo upload */}
                <div className="mb-5">
                  <label className={lbl}>Ganti Foto (opsional)</label>
                  <div className="relative border border-dashed border-theme overflow-hidden cursor-pointer hover:border-theme-2 transition"
                    onClick={() => editFileRef.current?.click()}>
                    {editPreview || editingItem.imagePath ? (
                      <div className="relative h-40">
                        <img src={editPreview || editingItem.imagePath} alt="preview" className="w-full h-full object-cover" />
                        {editPreview && (
                          <button type="button" onClick={e => { e.stopPropagation(); setEditPreview(null); setEditingItem(p => ({ ...p, _newImage: null })); if (editFileRef.current) editFileRef.current.value = ''; }}
                            className="absolute top-2 right-2 bg-black/50 text-white p-1 hover:bg-black/80 transition"><X size={14} /></button>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white/60 text-[9px] text-center py-1 tracking-[0.15em] uppercase">
                          {editPreview ? 'Foto baru' : 'Foto saat ini — klik untuk ganti'}
                        </div>
                      </div>
                    ) : (
                      <div className="h-32 flex flex-col items-center justify-center gap-2 text-theme-3">
                        <Upload size={24} className="text-theme-3" /><p className="text-xs">Klik untuk upload foto</p>
                      </div>
                    )}
                    <input ref={editFileRef} type="file" name="image" accept="image/*" className="hidden" onChange={handleEditChange} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div><label className={lbl}>Judul *</label><input type="text" name="title" value={editingItem.title} onChange={handleEditChange} className={inp} /></div>
                  <div>
                    <label className={lbl}>Kategori *</label>
                    <select name="category" value={editingItem.category} onChange={handleEditChange} className={inp}>
                      {defaultCategories.map(c => <option key={c} value={c}>{c}</option>)}
                      <option value="__custom__">+ Kategori lain</option>
                    </select>
                    {editingItem.category === '__custom__' && (
                      <input type="text" name="customCategory" value={editingItem.customCategory || ''} onChange={handleEditChange} className={inp + ' mt-2'} placeholder="Nama kategori baru" />
                    )}
                  </div>
                  <div><label className={lbl}>Deskripsi Singkat *</label><input type="text" name="description" value={editingItem.description} onChange={handleEditChange} className={inp} /></div>
                  <div><label className={lbl}>Deskripsi Lengkap</label><textarea name="fullDescription" value={editingItem.fullDescription || ''} onChange={e => setEditingItem(p => ({ ...p, fullDescription: e.target.value }))} rows="2" className={inp + ' resize-none'} /></div>
                  <div className="grid grid-cols-2 gap-3">
                    {[['camera','Kamera'],['lens','Lensa'],['settings','Setting'],['location','Lokasi']].map(([k,l]) => (
                      <div key={k}>
                        <label className={lbl}>{l}</label>
                        <input type="text" name={k} value={editingItem.details?.[k] || ''} onChange={e => setEditingItem(p => ({ ...p, details: { ...p.details, [k]: e.target.value } }))} className={inp} />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button onClick={handleSaveEdit} disabled={submitting}
                      className="flex-1 bg-invert text-invert py-2.5 text-[11px] tracking-[0.2em] uppercase hover:opacity-85 transition disabled:opacity-40 flex items-center justify-center gap-2">
                      <Save size={13} />{submitting ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <button onClick={() => { setEditingItem(null); setEditPreview(null); }}
                      className="px-4 py-2.5 border border-theme text-theme-3 text-[11px] tracking-[0.2em] uppercase hover:text-theme hover:border-theme-2 transition flex items-center gap-2">
                      <RotateCcw size={13} /> Batal
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Add new photo form */
              <div className="bg-surface border border-theme p-6">
                <p className="font-serif text-lg text-theme mb-6">Tambah Foto Baru</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Upload */}
                  <div>
                    <label className={lbl}>Foto</label>
                    <div className="relative border border-dashed border-theme overflow-hidden cursor-pointer hover:border-theme-2 transition"
                      onClick={() => fileRef.current?.click()}>
                      {preview ? (
                        <div className="relative h-48">
                          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                          <button type="button"
                            onClick={e => { e.stopPropagation(); setPreview(null); setForm(p => ({ ...p, image: null })); if (fileRef.current) fileRef.current.value = ''; }}
                            className="absolute top-2 right-2 bg-black/50 text-white p-1 hover:bg-black/80 transition"><X size={14} /></button>
                        </div>
                      ) : (
                        <div className="h-36 flex flex-col items-center justify-center gap-2 text-theme-3">
                          <Upload size={28} /><p className="text-xs">Klik untuk upload</p>
                          <p className="text-[10px] text-theme-3">JPG, PNG, WebP — maks 10MB</p>
                        </div>
                      )}
                      <input ref={fileRef} type="file" name="image" accept="image/*" className="hidden" onChange={handleChange} />
                    </div>
                  </div>

                  <div><label className={lbl}>Judul *</label><input type="text" name="title" value={form.title} onChange={handleChange} required className={inp} placeholder="Urban Portrait Series" /></div>
                  <div>
                    <label className={lbl}>Kategori *</label>
                    <select name="category" value={form.category} onChange={handleChange} required className={inp}>
                      <option value="">Pilih kategori...</option>
                      {defaultCategories.map(c => <option key={c} value={c}>{c}</option>)}
                      <option value="__custom__">+ Kategori lain</option>
                    </select>
                    {form.category === '__custom__' && (
                      <input type="text" name="customCategory" value={form.customCategory} onChange={handleChange} required className={inp + ' mt-2'} placeholder="Nama kategori baru" />
                    )}
                  </div>
                  <div><label className={lbl}>Deskripsi Singkat *</label><input type="text" name="description" value={form.description} onChange={handleChange} required className={inp} placeholder="Satu kalimat singkat" /></div>
                  <div><label className={lbl}>Deskripsi Lengkap</label><textarea name="full_description" value={form.full_description} onChange={handleChange} rows="2" className={inp + ' resize-none'} placeholder="Detail lebih lanjut..." /></div>
                  <div className="grid grid-cols-2 gap-3">
                    {[['camera','Kamera','Canon EOS R5'],['lens','Lensa','85mm f/1.4'],['settings','Setting','f/1.8 · 1/250s'],['location','Lokasi','Studio']].map(([n,l,p]) => (
                      <div key={n}><label className={lbl}>{l}</label><input type="text" name={n} value={form[n]} onChange={handleChange} className={inp} placeholder={p} /></div>
                    ))}
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full bg-invert text-invert py-3 text-[11px] tracking-[0.2em] uppercase hover:opacity-85 transition disabled:opacity-40 mt-2">
                    {submitting ? 'Menyimpan...' : '+ Tambah ke Gallery'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
