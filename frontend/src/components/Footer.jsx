import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary font-serif font-bold">
                P
              </div>
              <span className="font-serif text-lg font-bold">Photography</span>
            </div>
            <p className="text-white/60 text-sm">Capturing moments, creating memories.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#portfolio" className="hover:text-accent transition">Portfolio</a></li>
              <li><a href="#about" className="hover:text-accent transition">About</a></li>
              <li><a href="#contact" className="hover:text-accent transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="#" className="hover:text-accent transition">Portrait Sessions</a></li>
              <li><a href="#" className="hover:text-accent transition">Commercial Work</a></li>
              <li><a href="#" className="hover:text-accent transition">Events</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="mailto:hello@photography.com" className="hover:text-accent transition">hello@photography.com</a></li>
              <li><a href="tel:+15551234567" className="hover:text-accent transition">+1 (555) 123-4567</a></li>
              <li>New York, USA</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-white/60">
            <p>© {currentYear} Photography Portfolio. All rights reserved.</p>
            <div className="flex items-center gap-1 mt-4 md:mt-0">
              Made with <Heart size={16} className="text-accent" /> by Photographer
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
