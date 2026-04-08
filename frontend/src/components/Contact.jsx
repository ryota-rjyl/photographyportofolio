import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = React.useState('idle');

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 6000);
      } else { setStatus('error'); setTimeout(() => setStatus('idle'), 4000); }
    } catch { setStatus('error'); setTimeout(() => setStatus('idle'), 4000); }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@photography.com', href: 'mailto:hello@photography.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, label: 'Location', value: 'New York, USA', href: '#' },
  ];

  const inputClass = "w-full px-0 py-3 bg-transparent border-0 border-b border-theme text-theme text-sm placeholder:text-theme-3 focus:outline-none focus:border-theme-2 transition-colors font-light";

  return (
    <section id="contact" className="py-24 bg-theme">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-16">
          <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-theme-3 mb-3">Contact</p>
          <h2 className="text-4xl sm:text-5xl font-serif text-theme">Let's Connect</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <p className="text-theme-2 text-sm leading-relaxed mb-12 max-w-xs font-light">
              Ready to book your session or discuss a project? I'd love to hear from you.
            </p>
            <div className="space-y-8 mb-12">
              {contactInfo.map(info => (
                <a key={info.label} href={info.href} className="flex items-center gap-5 group">
                  <div className="w-9 h-9 border border-theme flex items-center justify-center flex-shrink-0 group-hover:bg-invert group-hover:border-invert transition-all">
                    <info.icon size={14} className="text-theme-3 group-hover:text-invert transition-colors" />
                  </div>
                  <div>
                    <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 mb-0.5">{info.label}</p>
                    <p className="text-theme text-sm font-medium group-hover:text-theme-2 transition-colors">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
            <div>
              <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 mb-4">Follow</p>
              <div className="flex gap-2">
                {['IG', 'FB', 'TW'].map(s => (
                  <a key={s} href="#"
                    className="w-9 h-9 border border-theme flex items-center justify-center text-[10px] font-mono text-theme-3 hover:bg-invert hover:text-invert hover:border-invert transition-all">
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 block mb-1">Name *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required className={inputClass} placeholder="Your name" />
              </div>
              <div>
                <label className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 block mb-1">Email *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} placeholder="your@email.com" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 block mb-1">Phone</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} className={inputClass} placeholder="Optional" />
              </div>
              <div>
                <label className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 block mb-1">Subject *</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} required className={inputClass} placeholder="Session type?" />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-medium tracking-[0.2em] uppercase text-theme-3 block mb-1">Message *</label>
              <textarea name="message" value={form.message} onChange={handleChange} required rows="4"
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-theme text-theme text-sm placeholder:text-theme-3 focus:outline-none focus:border-theme-2 transition-colors resize-none font-light"
                placeholder="Tell me about your project..." />
            </div>
            <button type="submit" disabled={status === 'loading'}
              className="flex items-center gap-3 bg-invert text-invert px-8 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase hover:opacity-85 transition disabled:opacity-40">
              {status === 'loading' ? 'Sending...' : <><span>Send Message</span><ArrowRight size={13} /></>}
            </button>
            {status === 'success' && <p className="text-[11px] tracking-wide text-theme-2 border-l-2 border-theme-2 pl-3">Message sent. I'll be in touch soon.</p>}
            {status === 'error' && <p className="text-[11px] tracking-wide text-red-500 border-l-2 border-red-500 pl-3">Something went wrong. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
