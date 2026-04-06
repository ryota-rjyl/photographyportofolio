import React from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed top-0 w-full bg-secondary/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-serif text-lg font-bold">
            P
          </div>
          <span className="font-serif text-xl font-bold text-primary hidden sm:block">Photography</span>
        </div>

        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop navigation */}
        <ul className="hidden md:flex gap-8 items-center">
          <li><a href="#portfolio" className="text-primary hover:text-accent font-medium">Portfolio</a></li>
          <li><a href="#about" className="text-primary hover:text-accent font-medium">About</a></li>
          <li><a href="#contact" className="text-primary hover:text-accent font-medium">Contact</a></li>
        </ul>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-secondary border-t border-primary/10 md:hidden">
            <ul className="flex flex-col gap-4 p-4">
              <li><a href="#portfolio" className="text-primary hover:text-accent font-medium" onClick={() => setIsOpen(false)}>Portfolio</a></li>
              <li><a href="#about" className="text-primary hover:text-accent font-medium" onClick={() => setIsOpen(false)}>About</a></li>
              <li><a href="#contact" className="text-primary hover:text-accent font-medium" onClick={() => setIsOpen(false)}>Contact</a></li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
