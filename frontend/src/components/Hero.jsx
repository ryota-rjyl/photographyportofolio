import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen bg-invert flex items-center justify-center relative overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-invert"></div>
        <div className="absolute top-3/4 left-0 right-0 h-px bg-invert"></div>
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-invert"></div>
        <div className="absolute right-1/4 top-0 bottom-0 w-px bg-invert"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full py-32 relative z-10">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left — 3 cols */}
          <div className="md:col-span-3 text-invert">
            <p className="text-[10px] font-medium tracking-[0.3em] uppercase text-invert/30 mb-10">
              Portrait & People Photography
            </p>
            <h1 className="text-[clamp(3rem,8vw,6rem)] font-serif font-normal leading-[1.0] mb-10 tracking-tight">
              Capturing<br />
              Human<br />
              <em className="not-italic text-invert/30">Moments</em>
            </h1>
            <p className="text-sm text-invert/50 mb-10 leading-relaxed max-w-sm font-light">
              Specializing in portraits and people photography — capturing essence and emotions that make each person unique.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#portfolio"
                className="inline-block bg-invert text-invert px-8 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase border border-invert/20 hover:border-invert/40 transition text-center"
                style={{ background: 'var(--invert-text)', color: 'var(--invert-bg)' }}>
                View Portfolio
              </a>
              <a href="#contact"
                className="inline-block border border-invert/20 text-invert/50 px-8 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase hover:border-invert/50 hover:text-invert/80 transition text-center">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right — 2 cols, decorative */}
          <div className="hidden md:flex md:col-span-2 items-center justify-center">
            <div className="relative w-full max-w-[260px]">
              <div className="aspect-[3/4] border border-invert/10 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-[8rem] leading-none text-invert/5 select-none">P</span>
                </div>
                <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-invert/25"></div>
                <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-invert/25"></div>
                <div className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-invert/25"></div>
                <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-invert/25"></div>
                <div className="absolute -bottom-3 -right-3 w-full h-full border border-invert/5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-invert/20" size={18} />
      </div>
    </section>
  );
}
