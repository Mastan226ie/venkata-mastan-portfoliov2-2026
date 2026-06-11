import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

/* ─── Roles for typewriter ─── */
const ROLES = [
  'Backend Developer',
  'Data Scientist',
  'ML Engineer',
  'API Builder',
];

/* ─── Typewriter component ─── */
const TypeWriter = ({ roles }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const delay = deleting
      ? 38
      : displayed.length === current.length
      ? 1800
      : 75;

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
    <span className="typing-cursor font-mono-custom" style={{ color: 'var(--amber)' }}>
      {displayed || '\u00A0'}
    </span>
  );
};

/* ─── Avatar ─── */
const Avatar = () => (
  <motion.div
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    style={{
      position: 'relative',
      width: 'clamp(180px, 24vw, 260px)',
      height: 'clamp(180px, 24vw, 260px)',
      flexShrink: 0,
    }}
  >
    {/* Outer ring */}
    <div style={{
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      border: '1px solid rgba(249,115,22,0.2)',
    }} />

    {/* Inner frame */}
    <div style={{
      position: 'absolute',
      inset: '6px',
      borderRadius: '50%',
      overflow: 'hidden',
      background: '#141414',
      border: '1px solid #252525',
    }}>
      <img
        src="/avatar-anime.png"
        alt="Venkata Mastan"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 10%',
          transform: 'scale(1.3)',
          transformOrigin: 'center 25%',
        }}
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    </div>
  </motion.div>
);

/* ─── Hero Section ─── */
const Hero = () => {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--dark)',
        paddingTop: '80px',
        paddingBottom: '48px',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            className="flex-1 max-w-lg w-full text-center lg:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            {/* Available badge */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-5">
              <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--emerald)' }} />
              <span className="font-mono-custom text-xs tracking-widest uppercase" style={{ color: '#4a4a4a' }}>
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="font-bold leading-tight mb-3" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>
              <span style={{ color: '#555' }}>Hi, I'm</span>
              <br />
              <span style={{ color: '#f4f4f5' }}>Venkata Mastan</span>
            </h1>

            {/* Role typewriter — fixed height to prevent layout shift */}
            <div style={{ height: '28px', marginBottom: '20px' }}>
              <span className="text-base md:text-lg">
                <TypeWriter roles={ROLES} />
              </span>
            </div>

            {/* Bio */}
            <p className="text-sm md:text-[0.95rem] leading-relaxed mb-8" style={{ color: '#565656', maxWidth: '420px', margin: '0 auto 32px' }}>
              B.Tech CSE student at Andhra University College of Engineering.
              Building scalable APIs, data pipelines, and ML systems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10">
              <a
                href="#projects"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                View Projects
                <ArrowRight size={14} />
              </a>
              <a
                href="https://github.com/Mastan226ie"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={14} />
                GitHub
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center lg:justify-start" style={{ paddingTop: '24px', borderTop: '1px solid #1c1c1c' }}>
              {[
                { value: '6+',  label: 'Projects' },
                { value: '2',   label: 'Internships' },
                { value: '5+',  label: 'Tech Stacks' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="stat-number text-xl font-bold">{stat.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#3a3a3a' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Avatar ── */}
          <motion.div
            className="flex-shrink-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <Avatar />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
