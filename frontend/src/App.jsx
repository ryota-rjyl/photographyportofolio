import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminGallery from './components/AdminGallery';

export default function App() {
  const [dark, setDark] = React.useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const isAdmin = window.location.pathname === '/admin';
  if (isAdmin) return <AdminGallery dark={dark} toggleDark={() => setDark(d => !d)} />;

  return (
    <div className="w-full bg-theme min-h-screen">
      <Header dark={dark} toggleDark={() => setDark(d => !d)} />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
