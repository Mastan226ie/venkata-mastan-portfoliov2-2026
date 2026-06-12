import { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Services from './components/Services/Services';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ParticlesCanvas from './components/ParticlesCanvas/ParticlesCanvas';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import CustomCursor from './components/CustomCursor/CustomCursor';

function App() {
  // Scroll reveal — IntersectionObserver for .reveal elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[var(--dark)] min-h-screen text-zinc-300 relative overflow-x-hidden">
      {/* Custom cursor */}
      <CustomCursor />

      {/* Canvas particle background */}
      <ParticlesCanvas />

      {/* Global ambient background orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Amber glow — top left */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-[160px]"
          style={{ background: 'rgba(249,115,22,0.05)' }} />
        {/* Emerald glow — mid right */}
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-[160px]"
          style={{ background: 'rgba(16,185,129,0.04)' }} />
        {/* Indigo glow — bottom left */}
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[160px]"
          style={{ background: 'rgba(99,102,241,0.04)' }} />

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(249,115,22,0.35) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Projects />
          <Services />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Scroll to top button */}
      <ScrollToTop />
    </div>
  );
}

export default App;
