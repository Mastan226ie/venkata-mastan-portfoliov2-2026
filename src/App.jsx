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

      {/* Global background effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Ambient Glow Orb 1 */}
        <div 
          className="absolute rounded-full filter blur-[130px] opacity-[0.09]"
          style={{
            top: '10%',
            left: '5%',
            width: '50vw',
            height: '50vw',
            background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
            animation: 'float-glow-1 25s ease-in-out infinite alternate',
            pointerEvents: 'none',
          }}
        />
        {/* Ambient Glow Orb 2 (Middle Section) */}
        <div 
          className="absolute rounded-full filter blur-[150px] opacity-[0.07]"
          style={{
            top: '45%',
            right: '5%',
            width: '45vw',
            height: '45vw',
            background: 'radial-gradient(circle, var(--slate) 0%, transparent 70%)',
            animation: 'float-glow-1 28s ease-in-out infinite alternate-reverse',
            pointerEvents: 'none',
          }}
        />
        {/* Ambient Glow Orb 3 */}
        <div 
          className="absolute rounded-full filter blur-[140px] opacity-[0.08]"
          style={{
            bottom: '10%',
            left: '10%',
            width: '55vw',
            height: '55vw',
            background: 'radial-gradient(circle, var(--slate) 0%, transparent 75%)',
            animation: 'float-glow-2 30s ease-in-out infinite alternate',
            pointerEvents: 'none',
          }}
        />
        {/* Very subtle slate dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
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
