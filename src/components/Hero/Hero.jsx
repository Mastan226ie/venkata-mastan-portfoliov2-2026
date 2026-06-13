import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown } from 'lucide-react';

/* ─── Typewriter component ─── */
const TypeWriter = ({ roles }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const delay = deleting
      ? 40
      : displayed.length === current.length
      ? 2000
      : 80;

    const t = setTimeout(() => {
      if (!deleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === current.length) {
        setDeleting(true);
      } else if (deleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((p) => (p + 1) % roles.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIndex, roles]);

  return (
    <span className="typing-cursor" style={{ color: 'var(--accent)' }}>
      {displayed}
    </span>
  );
};

const FLOAT_BADGES = [
  { label: 'SQL',     icon: '🗄️', style: { top: '14%',  left: '-14%' } },
  { label: 'React',   icon: '⚛️', style: { top: '14%',  right: '-14%' } },
  { label: 'Python',  icon: '🐍', style: { bottom: '14%', left: '-14%' } },
  { label: 'ML',      icon: '🤖', style: { bottom: '14%', right: '-14%' } },
  { label: 'Node.js', icon: '🟢', style: { bottom: '-18%', left: '50%', transform: 'translateX(-50%)' } },
];

const AnimeAvatar = () => (
  <>
    <style>{`
      @keyframes av-float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
      @keyframes av-badge0   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-7px)}  }
      @keyframes av-badge1   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-5px)}  }
      @keyframes av-badge2   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-9px)}  }
      @keyframes av-badge3   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-6px)}  }
      @keyframes av-badge4   { 0%,100%{transform:translateX(-50%) translateY(0px)}  50%{transform:translateX(-50%) translateY(-8px)}  }
      @keyframes av-orbit    { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: 'clamp(280px, 35vw, 420px)',
        height: 'clamp(280px, 35vw, 420px)',
        animation: 'av-float 6s ease-in-out infinite',
        flexShrink: 0,
      }}
    >
      {/* Soft warm backlight glow matching the bronze palette */}
      <div style={{
        position: 'absolute',
        inset: '-15px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184, 151, 109, 0.35) 0%, rgba(235, 220, 197, 0.12) 40%, transparent 70%)',
        filter: 'blur(20px)',
        zIndex: 0,
        pointerEvents: 'none',
      }} />

      {/* Orbit track ring (Single Ring) */}
      <div style={{
        position: 'absolute',
        inset: '-12px',
        borderRadius: '50%',
        border: '1.5px solid rgba(184, 151, 109, 0.45)',
        boxShadow: '0 0 25px rgba(184, 151, 109, 0.25)',
        animation: 'av-orbit 14s linear infinite',
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        {/* Orbiting glowing dot */}
        <div style={{
          position: 'absolute',
          top: '-6px',
          left: 'calc(50% - 6px)',
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: 'var(--accent)',
          boxShadow: '0 0 10px var(--accent), 0 0 20px var(--accent)',
        }} />
      </div>

      {/* Avatar Image container */}
      <div style={{
        position: 'absolute',
        inset: '0',
        borderRadius: '50%',
        overflow: 'hidden',
        border: '2px solid rgba(184, 151, 109, 0.65)',
        boxShadow: '0 0 30px rgba(184, 151, 109, 0.35), 0 15px 35px rgba(0,0,0,0.55)',
        background: 'var(--dark-2)',
        zIndex: 1,
      }}>
        <img
          src="/avatar-anime.png"
          alt="Anime Character"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 10%',
            transform: 'scale(1.1)',
            transformOrigin: 'center 20%',
          }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>

      {/* Floating skill badges (Rectangular style) */}
      {FLOAT_BADGES.map((b, i) => (
        <div
          key={b.label}
          style={{
            position: 'absolute',
            ...b.style,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.8rem',
            fontWeight: 500,
            color: '#f8fafc',
            background: 'var(--card-bg)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border)',
            padding: '8px 16px',
            borderRadius: '8px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            whiteSpace: 'nowrap',
            animation: `av-badge${i} ${3.5 + i * 0.4}s ease-in-out ${i * 0.5}s infinite`,
            zIndex: 10,
          }}
        >
          <span>{b.icon}</span>
          {b.label}
        </div>
      ))}
    </div>
  </>
);

/* ─────────────────────────────────────────────────
   Hero Section
   ───────────────────────────────────────────────── */
const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden hero-grid"
    >
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'var(--dark)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-20">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            className="flex-1 max-w-2xl w-full text-center lg:text-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center lg:justify-start gap-2.5 mb-6"
            >
              <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
              <span className="text-sm font-medium tracking-wide" style={{ color: 'var(--slate)' }}>
                Available for opportunities
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] mb-5 tracking-tight"
            >
              <span style={{ color: '#f8fafc' }}>Hi, I'm </span>
              <br className="hidden md:block" />
              <span className="grad">Venkata Mastan</span>
            </motion.h1>

            {/* Role typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-3xl font-semibold mb-6 h-10"
              style={{ color: '#e2e8f0' }}
            >
              I build <TypeWriter roles={['clean REST APIs.', 'scalable backends.', 'AI-driven systems.', 'robust architectures.','data pipelines.','ml architectures.']} />
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
              style={{ color: '#e2e8f0' }}
            >
              A passionate Software Developer skilled in React, Node.js, Python, and data-driven pipelines.
              I craft secure, performant, and delightful digital experiences.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex justify-center lg:justify-start mb-14"
            >
              <a
                href="#projects"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Projects
                <ChevronRight size={18} />
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex gap-10 justify-center lg:justify-start"
            >
              {[
                { value: '6+', label: 'PROJECTS' },
                { value: '2+', label: 'INTERNSHIPS' },
                { value: '10+', label: 'TECH STACK' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left flex flex-col gap-1">
                  <div className="stat-number text-3xl font-bold">{stat.value}</div>
                  <div className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--slate)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Anime Avatar ── */}
          <motion.div
            className="flex-shrink-0 flex justify-center w-full lg:w-auto"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <AnimeAvatar />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator arrow */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-none z-10"
        style={{ cursor: 'none' }}
        onClick={() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-[10px] font-mono-custom tracking-widest uppercase text-[#71717a] hover:text-[var(--accent)] transition-colors duration-200">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-[var(--accent)]" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
