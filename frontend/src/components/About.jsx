import React from 'react';

export default function About() {
  const stats = [
    { value: '150+', label: 'Projects' },
    { value: '200+', label: 'Clients' },
    { value: '8+', label: 'Years' },
  ];

  return (
    <section id="about" className="bg-invert">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 min-h-[480px]">
          {/* Left visual */}
          <div className="relative flex items-center justify-center py-20 md:border-r border-invert/8">
            <div className="relative">
              <div className="w-52 sm:w-64 aspect-[3/4] border border-invert/10 relative">
                <span className="absolute inset-0 flex items-center justify-center font-serif text-[6rem] text-invert/5 select-none">P</span>
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-invert/30"></div>
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-invert/30"></div>
                <div className="absolute -bottom-2 -right-2 w-full h-full border border-invert/5"></div>
              </div>
              {/* Stats */}
              <div className="absolute -right-4 sm:-right-12 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {stats.map(s => (
                  <div key={s.label} className="border border-invert/10 px-3 py-2 text-center min-w-[64px]">
                    <p className="font-serif font-bold text-lg text-invert">{s.value}</p>
                    <p className="text-[8px] tracking-[0.2em] uppercase text-invert/30 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right text */}
          <div className="py-16 sm:py-20 md:pl-14 flex flex-col justify-center">
            <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-invert/25 mb-6">About Me</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-invert leading-tight mb-8">
              Bringing Stories<br />to Life Through<br />
              <em className="not-italic text-invert/30">Portraits</em>
            </h2>
            <p className="text-sm text-invert/50 leading-relaxed mb-4 font-light max-w-sm">
              With over 8 years of experience, I specialize in capturing the authentic essence of people — meaningful portraits that tell stories and evoke emotions.
            </p>
            <p className="text-sm text-invert/40 leading-relaxed mb-10 font-light max-w-sm">
              Every session is a collaborative journey. Natural light, genuine connection, authentic results.
            </p>
            <a href="#contact"
              className="self-start border border-invert/20 text-invert/60 px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase hover:border-invert/50 hover:text-invert/90 transition">
              Start Your Session
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
