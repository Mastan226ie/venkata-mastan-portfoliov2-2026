import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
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
    <span className="typing-cursor font-mono-custom" style={{ color: 'var(--amber)' }}>
      {displayed}
    </span>
  );
};

/* ─── Avatar — clean circle, no spinning rings ─── */
const Avatar = () => (
  <motion.div
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    style={{
      position: 'relative',
      width: 'clamp(200px, 28vw, 300px)',
      height: 'clamp(200px, 28vw, 300px)',
      flexShrink: 0,
    }}
  >
    {/* Simple amber circle border */}
    <div style={{
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      border: '1px solid rgba(249,115,22,0.25)',
    }} />

    {/* Avatar frame */}
    <div style={{
      position: 'absolute',
      inset: '5%',
      borderRadius: '50%',
      overflow: 'hidden',
      background: '#111',
      border: '1px solid #1e1e1e',
    }}>
      <img
        src="/avatar-anime.png"
        alt="Venkata Mastan Mudigonda"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 15%',
          transform: 'scale(1.35)',
          transformOrigin: 'center 30%',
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
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--dark)' }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 pt-24 pb-16 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* ── LEFT: Text Content ── */}
          <motion.div
            className="flex-1 max-w-xl w-full text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Available badge */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--emerald)' }} />
              <span className="font-mono-custom text-xs tracking-widest uppercase" style={{ color: '#52525b' }}>
                Available for opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4">
              <span style={{ color: '#71717a' }}>Hi, I'm</span>
              <br />
              <span style={{ color: '#fafafa' }}>Venkata Mastan</span>
            </h1>

            {/* Role typewriter */}
            <div className="text-lg md:text-xl mb-6 h-7">
              <TypeWriter roles={ROLES} />
            </div>

            {/* Bio */}
            <p className="text-sm md:text-base leading-relaxed mb-8" style={{ color: '#52525b' }}>
              B.Tech CSE student at Andhra University College of Engineering, Visakhapatnam.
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
                <ChevronRight size={15} />
              </a>
              <a
                href="https://github.com/Mastan226ie"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FaGithub size={15} />
                GitHub
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex gap-8 justify-center lg:justify-start">
              {[
                { value: '6+', label: 'Projects' },
                { value: '2',  label: 'Internships' },
                { value: '5+', label: 'Tech Stacks' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="stat-number text-xl font-bold">{stat.value}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#3f3f46' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Avatar ── */}
          <motion.div
            className="flex-shrink-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Avatar />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="w-px h-8"
            style={{ background: 'linear-gradient(to bottom, #333, transparent)' }}
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
