import React from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Header({ dark, toggleDark }) {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const links = ['Portfolio', 'About', 'Contact'];

  const navBase = scrolled
    ? 'bg-theme border-b border-theme'
    : 'bg-transparent border-b border-transparent';

  const textColor = scrolled ? 'text-theme' : 'text-white';
  const mutedColor = scrolled ? 'text-theme-2 hover:text-theme' : 'text-white/60 hover:text-white';

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBase} ${scrolled ? 'py-3' : 'py-5'}`}>
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-7 h-7 bg-invert flex items-center justify-center flex-shrink-0">
            <span className="text-invert font-serif text-xs font-bold">P</span>
          </div>
          <span className={`font-serif text-sm font-bold tracking-wide hidden sm:block ${textColor} transition-colors`}>
            Photography
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
                className={`text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${mutedColor}`}>
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button onClick={toggleDark}
            className={`w-8 h-8 flex items-center justify-center transition-colors ${mutedColor}`}
            title={dark ? 'Light mode' : 'Dark mode'}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Book CTA — desktop */}
          <a href="#contact"
            className={`hidden md:block text-[11px] font-medium tracking-[0.2em] uppercase px-5 py-2.5 border transition-all ${
              scrolled
                ? 'border-theme text-theme hover:bg-invert hover:text-invert hover:border-invert'
                : 'border-white/40 text-white/80 hover:border-white hover:text-white'
            }`}>
            Book
          </a>

          {/* Mobile menu btn */}
          <button onClick={() => setOpen(!open)} className={`md:hidden transition-colors ${textColor}`}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-theme border-t border-theme">
          <ul className="max-w-6xl mx-auto px-4 py-2 flex flex-col">
            {links.map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase text-theme-2 hover:text-theme border-b border-theme last:border-0 transition-colors">
                  {l}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a href="#contact" onClick={() => setOpen(false)}
                className="block py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-center border border-theme text-theme hover:bg-invert hover:text-invert hover:border-invert transition-all">
                Book Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
