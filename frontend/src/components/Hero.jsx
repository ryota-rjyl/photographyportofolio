import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-primary via-primary to-primary/90 flex items-center justify-center relative overflow-hidden pt-20">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="text-white">
            <div className="mb-6 inline-block">
              <span className="text-accent text-sm font-semibold tracking-widest">WELCOME TO MY PORTFOLIO</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Capturing Human <span className="text-accent">Moments</span>
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-lg">
              I specialize in portrait and people photography, capturing the essence and emotions that make each person unique. Let me tell your story through the lens.
            </p>
            <div className="flex gap-4">
              <a href="#portfolio" className="bg-accent text-primary px-8 py-3 rounded font-semibold hover:bg-accent/90 transition">
                View Portfolio
              </a>
              <a href="#contact" className="border-2 border-accent text-accent px-8 py-3 rounded font-semibold hover:bg-accent/10 transition">
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right side - Image placeholder */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="text-center text-white/40">
                <div className="w-32 h-32 border-2 border-white/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="font-serif text-lg">Featured Image</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-accent" size={24} />
        </div>
      </div>
    </section>
  );
}
