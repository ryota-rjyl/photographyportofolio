import React from 'react';
import { Award, Camera, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Camera, label: 'Projects Completed', value: '150+' },
    { icon: Heart, label: 'Happy Clients', value: '200+' },
    { icon: Award, label: 'Years Experience', value: '8+' },
  ];

  return (
    <section id="about" className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Image placeholder */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="text-center text-white/40">
                <div className="w-32 h-32 border-2 border-white/20 rounded-lg flex items-center justify-center">
                  <span className="font-serif text-lg">Photographer</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Text content */}
          <div>
            <div className="mb-6">
              <span className="text-accent text-sm font-semibold tracking-widest">ABOUT ME</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Bringing Stories to Life Through <span className="text-accent">Portraits</span>
            </h2>
            
            <p className="text-white/80 text-lg mb-6 leading-relaxed">
              With over 8 years of experience in professional photography, I specialize in capturing the authentic essence of people. My passion lies in creating meaningful portraits that tell stories and evoke emotions.
            </p>

            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Every session is a collaborative journey to create images that you'll treasure for a lifetime. I believe in the power of genuine connection and using natural light to highlight the best in every subject.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8 py-8 border-t border-b border-white/10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="text-accent mx-auto mb-3" size={28} />
                  <p className="text-2xl font-serif font-bold text-accent mb-2">{stat.value}</p>
                  <p className="text-white/60 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-white/80 mb-8">
              Let's collaborate to create something extraordinary that captures your unique story.
            </p>

            <a href="#contact" className="inline-block bg-accent text-primary px-8 py-3 rounded font-semibold hover:bg-accent/90 transition">
              Start Your Session
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
