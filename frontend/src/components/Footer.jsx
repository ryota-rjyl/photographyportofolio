import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-invert border-t border-invert/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-invert/90 flex items-center justify-center border border-invert/20">
                <span className="font-serif text-[10px] font-bold text-invert">P</span>
              </div>
              <span className="font-serif text-sm text-invert tracking-wide">Photography</span>
            </div>
            <p className="text-invert/30 text-xs font-light leading-relaxed">Capturing moments,<br />creating memories.</p>
          </div>
          {[
            { title: 'Navigate', items: [['Portfolio','#portfolio'],['About','#about'],['Contact','#contact']] },
            { title: 'Services', items: [['Portrait Sessions','#'],['Commercial Work','#'],['Events','#']] },
            { title: 'Contact', items: [['hello@photography.com','mailto:hello@photography.com'],['+1 (555) 123-4567','tel:+15551234567'],['New York, USA','#']] },
          ].map(col => (
            <div key={col.title}>
              <p className="text-[9px] font-medium tracking-[0.25em] uppercase text-invert/25 mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.items.map(([label, href]) => (
                  <li key={label}><a href={href} className="text-invert/40 text-xs hover:text-invert/70 transition font-light">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-invert/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-invert/20 text-[10px] tracking-wide">© {year} Photography Portfolio.</p>
          <a href="/admin" className="text-invert/15 text-[10px] tracking-[0.2em] uppercase hover:text-invert/40 transition">Admin Panel</a>
        </div>
      </div>
    </footer>
  );
}
