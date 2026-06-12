import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact'  },
];

const Navbar = () => {
  const [scrolled, setScrolled]         = useState(false);
  const [active, setActive]             = useState('home');
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 60);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollY / docH) * 100);

      const sections = ['home', 'about', 'projects', 'services', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - 120 <= scrollY) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 glass-panel rounded-none border-t-0 border-l-0 border-r-0 border-b'
            : 'py-5 bg-transparent'
        }`}
        style={scrolled ? { borderBottomColor: 'rgba(249,115,22,0.1)' } : {}}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex items-center"
          >
            <span className="font-bold text-2xl tracking-wide" style={{ color: '#fafafa', fontFamily: 'Inter, sans-serif' }}>
              mastan<span style={{ color: 'var(--amber)' }}>.</span>
            </span>
          </a>

          {/* Desktop Nav (Right) */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                className={`nav-link text-sm font-medium transition-colors ${active === item.href.replace('#', '') ? 'active' : ''}`}
                style={active === item.href.replace('#', '') ? { color: 'var(--amber)' } : { color: '#a1a1aa' }}
                onMouseEnter={e => e.target.style.color = 'var(--amber)'}
                onMouseLeave={e => {
                  if (active !== item.href.replace('#', '')) {
                    e.target.style.color = '#a1a1aa';
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </div>



          {/* Mobile Toggle */}
          <button
            className="md:hidden transition-colors"
            style={{ color: '#a1a1aa' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--amber)'}
            onMouseLeave={e => e.currentTarget.style.color = '#a1a1aa'}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-menu md:hidden"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                className="font-orbitron text-2xl font-bold tracking-widest transition-colors"
                style={{ color: '#fafafa' }}
                onMouseEnter={e => e.target.style.color = 'var(--amber)'}
                onMouseLeave={e => e.target.style.color = '#fafafa'}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
