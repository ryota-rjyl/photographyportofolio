import React from 'react';
import { X, Camera, MapPin, Settings, Eye } from 'lucide-react';

export default function Gallery() {
  const [items, setItems] = React.useState([]);
  const [category, setCategory] = React.useState('All');
  const [selected, setSelected] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch('http://localhost:5000/api/gallery')
      .then(r => r.json())
      .then(d => { setItems(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(items.map(i => i.category))];
  const filtered = category === 'All' ? items : items.filter(i => i.category === category);

  // Count per category
  const countMap = items.reduce((acc, i) => {
    acc[i.category] = (acc[i.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <section id="portfolio" className="py-24 bg-theme">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-theme-3 mb-3">Portfolio</p>
            <h2 className="text-4xl sm:text-5xl font-serif text-theme">Selected Work</h2>
          </div>
          <a href="/admin"
            className="text-[11px] font-medium tracking-[0.2em] uppercase text-theme-3 hover:text-theme border-b border-theme-3 hover:border-theme pb-0.5 transition-colors self-start sm:self-auto">
            Manage Photos →
          </a>
        </div>

        {/* Category pills with count */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map(cat => {
            const count = cat === 'All' ? items.length : (countMap[cat] || 0);
            const active = category === cat;
            return (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`group flex items-center gap-2 px-4 py-2 text-[11px] font-medium tracking-[0.15em] uppercase border transition-all duration-200 ${
                  active
                    ? 'bg-invert text-invert border-invert'
                    : 'bg-transparent text-theme-3 border-theme hover:text-theme hover:border-theme-2'
                }`}>
                <span>{cat}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-sm transition-colors ${
                  active ? 'bg-invert/20 text-invert' : 'bg-surface text-theme-3 group-hover:bg-border'
                }`}
                style={active ? { background: 'rgba(255,255,255,0.15)', color: 'var(--invert-text)' } : {}}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`bg-surface animate-pulse ${i % 5 === 0 ? 'md:col-span-2' : ''}`}
                style={{ aspectRatio: i % 5 === 0 ? '4/3' : '3/4' }}></div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="py-24 flex flex-col items-center gap-4 border border-dashed border-theme">
            <Camera className="text-theme-3" size={32} />
            <p className="text-theme-3 text-sm">
              {category === 'All' ? 'Belum ada foto.' : `Tidak ada foto di kategori "${category}".`}
            </p>
            {category !== 'All' && (
              <button onClick={() => setCategory('All')}
                className="text-[11px] uppercase tracking-[0.2em] text-theme-2 hover:text-theme border-b border-current pb-0.5 transition-colors">
                Lihat semua
              </button>
            )}
          </div>
        )}

        {/* Mosaic grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filtered.map((item, i) => {
              const featured = i % 7 === 0 && filtered.length > 2;
              return (
                <div key={item.id}
                  onClick={() => setSelected(item)}
                  className={`group cursor-pointer relative overflow-hidden bg-surface ${featured ? 'md:col-span-2' : ''}`}
                  style={{ aspectRatio: featured ? '16/10' : '3/4' }}>
                  {item.imagePath
                    ? <img src={item.imagePath} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    : <div className="w-full h-full flex items-center justify-center"><Camera className="text-theme-3" size={28} /></div>
                  }
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <span className="text-[9px] font-medium tracking-[0.2em] uppercase text-white/50 mb-1">{item.category}</span>
                    <h3 className="font-serif text-white text-sm sm:text-base leading-tight">{item.title}</h3>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-7 h-7 bg-black/30 backdrop-blur-sm flex items-center justify-center">
                      <Eye size={12} className="text-white" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-3 sm:p-6"
          onClick={() => setSelected(null)}>
          <div className="bg-theme w-full max-w-4xl max-h-[92vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}>

            {/* Modal bar */}
            <div className="sticky top-0 bg-theme border-b border-theme flex items-center justify-between px-5 py-3 z-10">
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-theme-3">{selected.category}</span>
                <span className="text-theme-3 text-xs">·</span>
                <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-theme-3">#{selected.id}</span>
              </div>
              <button onClick={() => setSelected(null)} className="text-theme-3 hover:text-theme transition p-1">
                <X size={19} />
              </button>
            </div>

            {/* Image */}
            <div className="bg-surface" style={{ maxHeight: '52vh' }}>
              {selected.imagePath
                ? <img src={selected.imagePath} alt={selected.title} className="w-full object-contain" style={{ maxHeight: '52vh' }} />
                : <div className="flex items-center justify-center py-16"><Camera className="text-theme-3" size={48} /></div>
              }
            </div>

            {/* Info */}
            <div className="p-5 sm:p-8 grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif text-theme mb-3">{selected.title}</h2>
                <p className="text-theme-2 text-sm leading-relaxed mb-2">{selected.description}</p>
                <p className="text-theme-3 text-sm leading-relaxed">{selected.fullDescription}</p>
              </div>
              <div>
                <p className="text-[9px] font-medium tracking-[0.25em] uppercase text-theme-3 mb-5">Technical Details</p>
                <div className="space-y-4">
                  {[
                    { icon: Camera, label: 'Camera', val: selected.details?.camera },
                    { icon: Eye, label: 'Lens', val: selected.details?.lens },
                    { icon: Settings, label: 'Settings', val: selected.details?.settings },
                    { icon: MapPin, label: 'Location', val: selected.details?.location },
                  ].filter(d => d.val).map(({ icon: Icon, label, val }) => (
                    <div key={label} className="flex gap-3 pb-4 border-b border-theme last:border-0">
                      <Icon size={13} className="text-theme-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 mb-0.5">{label}</p>
                        <p className="text-theme text-sm">{val}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <a href="#contact" onClick={() => setSelected(null)}
                  className="block w-full mt-6 bg-invert text-invert py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-center hover:opacity-90 transition">
                  Book a Session
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
