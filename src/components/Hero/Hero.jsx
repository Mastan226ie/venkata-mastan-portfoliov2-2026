import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

/* ─── Roles for typewriter ─── */
const ROLES = [
  'Backend Developer',
  'Data Scientist',
  'AI Enthusiast',
  'API Architect',
  'ML Engineer',
];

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
    <span className="typing-cursor font-orbitron" style={{ color: 'var(--amber)' }}>
      {displayed}
    </span>
  );
};

/* ─── Floating badges ─── */
const FLOAT_BADGES = [
  { label: 'Python',  icon: '🐍', style: { top: '2%',   right: '-8%'  } },
  { label: 'FastAPI', icon: '⚡', style: { bottom: '8%', right: '-12%' } },
  { label: 'ML',      icon: '🧠', style: { top: '22%',  left: '-14%'  } },
  { label: 'SQL',     icon: '🗄️', style: { bottom: '2%', left: '-4%'  } },
];

const AnimeAvatar = () => (
  <>
    <style>{`
      @keyframes av-spin-a   { from{transform:rotate(0deg)}   to{transform:rotate(360deg)}  }
      @keyframes av-spin-b   { from{transform:rotate(360deg)} to{transform:rotate(0deg)}    }
      @keyframes av-spin-c   { from{transform:rotate(0deg)}   to{transform:rotate(360deg)}  }
      @keyframes av-orbit    { from{transform:rotate(0deg)}   to{transform:rotate(360deg)}  }
      @keyframes av-float    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
      @keyframes av-badge0   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-7px)}  }
      @keyframes av-badge1   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-5px)}  }
      @keyframes av-badge2   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-9px)}  }
      @keyframes av-badge3   { 0%,100%{transform:translateY(0px)}  50%{transform:translateY(-6px)}  }
      @keyframes av-glow-pulse {
        0%,100%{ box-shadow: 0 0 20px rgba(249,115,22,0.3), 0 0 50px rgba(249,115,22,0.1), inset 0 0 20px rgba(249,115,22,0.05); }
        50%    { box-shadow: 0 0 40px rgba(249,115,22,0.6), 0 0 90px rgba(249,115,22,0.2), inset 0 0 30px rgba(249,115,22,0.1); }
      }
    `}</style>

    <div
      style={{
        position: 'relative',
        width: 'clamp(220px, 30vw, 340px)',
        height: 'clamp(220px, 30vw, 340px)',
        animation: 'av-float 5s ease-in-out infinite',
        flexShrink: 0,
      }}
    >
      {/* Ring A — amber */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        border: '1px solid rgba(249,115,22,0.28)',
        animation: 'av-spin-a 18s linear infinite',
      }} />
      {/* Ring B — indigo dashed */}
      <div style={{
        position: 'absolute', inset: '-18px', borderRadius: '50%',
        border: '1px dashed rgba(99,102,241,0.2)',
        animation: 'av-spin-b 26s linear infinite',
      }} />
      {/* Ring C — emerald */}
      <div style={{
        position: 'absolute', inset: '-34px', borderRadius: '50%',
        border: '1px solid rgba(16,185,129,0.12)',
        animation: 'av-spin-c 36s linear infinite',
      }} />

      {/* Orbiting glowing dot — amber */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        width: 'calc(100% + 60px)', height: 'calc(100% + 60px)',
        marginTop: 'calc(-50% - 30px)', marginLeft: 'calc(-50% - 30px)',
        borderRadius: '50%',
        animation: 'av-orbit 10s linear infinite',
        pointerEvents: 'none',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: '50%',
          transform: 'translateX(-50%)',
          width: 10, height: 10, borderRadius: '50%',
          background: 'var(--amber)',
          boxShadow: '0 0 16px rgba(249,115,22,0.9), 0 0 32px rgba(249,115,22,0.5)',
        }} />
      </div>

      {/* Avatar frame */}
      <div style={{
        position: 'absolute',
        inset: '4%',
        borderRadius: '50%',
        overflow: 'hidden',
        border: '2px solid rgba(249,115,22,0.35)',
        animation: 'av-glow-pulse 3s ease-in-out infinite',
        background: 'linear-gradient(135deg, #18100a, #120a1a)',
      }}>
        <img
          src="/avatar-anime.png"
          alt="Venkata Mastan Mudigonda — Anime Avatar"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 15%',
            transform: 'scale(1.35)',
            transformOrigin: 'center 30%',
          }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>

      {/* Floating skill badges */}
      {FLOAT_BADGES.map((b, i) => (
        <div
          key={b.label}
          style={{
            position: 'absolute',
            ...b.style,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.72rem',
            fontWeight: 600,
            color: '#e4e4e7',
            background: 'rgba(9,9,11,0.88)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(249,115,22,0.2)',
            padding: '5px 12px',
            borderRadius: 50,
            boxShadow: '0 4px 20px rgba(0,0,0,0.4), 0 0 12px rgba(249,115,22,0.08)',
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
        style={{ background: 'linear-gradient(to bottom, #09090b, #111113, #09090b)' }}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px] pointer-events-none animate-pulse"
        style={{ background: 'rgba(249,115,22,0.06)' }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'rgba(99,102,241,0.06)' }}
      />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(16,185,129,0.03)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            className="flex-1 max-w-2xl w-full text-center lg:text-left"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center lg:justify-start gap-2 mb-5"
            >
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--emerald)' }} />
              <span className="font-mono-custom text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--emerald)' }}>
                Available for opportunities
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05] mb-4"
            >
              <span style={{ color: '#a1a1aa' }}>Hi, I'm</span>
              <br />
              <span className="gradient-text font-orbitron">Venkata</span>
              <br />
              <span className="text-white font-orbitron">Mastan</span>
            </motion.h1>

            {/* Role typewriter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-xl md:text-2xl mb-6 h-8"
            >
              <TypeWriter roles={ROLES} />
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
              style={{ color: '#71717a' }}
            >
              B.Tech CSE student at{' '}
              <span style={{ color: '#d4d4d8' }}>Andhra University College of Engineering, Visakhapatnam</span>.
              Crafting scalable backends, data-driven AI systems, and full-stack apps.
              Passionate about turning data into decisions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-12"
            >
              <a
                href="#projects"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore Projects
                <ChevronRight size={16} />
              </a>
              <a
                href="https://github.com/Mastan226ie"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={16} />
                GitHub
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex gap-8 justify-center lg:justify-start"
            >
              {[
                { value: '6+', label: 'Projects Built' },
                { value: '2+', label: 'Internships'    },
                { value: '5+', label: 'Tech Stacks'    },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="stat-number text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs mt-1" style={{ color: '#52525b' }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Anime Avatar ── */}
          <motion.div
            className="flex-shrink-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, type: 'spring', stiffness: 70 }}
          >
            <AnimeAvatar />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-xs font-mono-custom tracking-[0.2em] uppercase" style={{ color: '#3f3f46' }}>Scroll</span>
          <motion.div
            className="w-px h-10"
            style={{ background: 'linear-gradient(to bottom, var(--amber), transparent)' }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
