import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Sales Analysis & Forecasting',
    description:
      'Time-series forecasting model predicting future sales trends using historical data. Built a FastAPI backend serving predictions via RESTful endpoints for real-time business intelligence.',
    tags: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'Matplotlib', 'ML'],
    github: 'https://github.com/Mastan226ie/Sales-Analysis-nd-Forecasting',
    demo: null,
    category: 'Data Science',
    featured: true,
  },
  {
    id: 2,
    title: 'SramanSneakyQR',
    description:
      'A modern QR code utility application built with TypeScript. Features dynamic QR generation, scanning capabilities, and a clean responsive UI deployed on Vercel.',
    tags: ['TypeScript', 'React', 'Vite', 'Vercel'],
    github: 'https://github.com/Mastan226ie/Sraman-sneakyQR',
    demo: 'https://sraman-sneaky-qr.vercel.app',
    category: 'Web App',
    featured: true,
  },
  {
    id: 3,
    title: 'Portfolio v1 — Vibe-Coded',
    description:
      'First version of my personal portfolio, entirely vibe-coded with AI assistance. Showcases projects, skills and contact info with a modern design approach.',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/Mastan226ie/venkatamastan-mudigonda-portfolio',
    demo: 'https://mastan-mudigonda-portfolio.vercel.app',
    category: 'Web App',
    featured: false,
  },
  {
    id: 4,
    title: 'Mapras Weather App',
    description:
      'Real-time weather application built with React, fetching live data from a weather API. Clean UI with dynamic backgrounds, temperature, humidity, and forecast cards.',
    tags: ['React', 'JavaScript', 'Weather API', 'Vercel'],
    github: 'https://github.com/Mastan226ie/mapras-weather-app',
    demo: 'https://mapras-weather-app.vercel.app',
    category: 'Web App',
    featured: false,
  },
  {
    id: 5,
    title: 'Trajecta',
    description:
      'A TypeScript-powered trajectory tracking application with a focus on data processing and visualization. Built for performance with a modern component architecture.',
    tags: ['TypeScript', 'React', 'Data Visualization', 'Algorithms'],
    github: 'https://github.com/Mastan226ie/Trajecta',
    demo: null,
    category: 'Data Science',
    featured: false,
  },
  {
    id: 6,
    title: 'BlogPost Web App',
    description:
      'Flask-based blog platform with full CRUD operations. Features user authentication, rich-text editor, SQL database persistence, and a clean responsive layout.',
    tags: ['Python', 'Flask', 'SQL', 'HTML', 'CSS', 'Bootstrap'],
    github: 'https://github.com/Mastan226ie/BlogPost',
    demo: null,
    category: 'Backend',
    featured: true,
  },
];

const CATEGORIES = ['All', 'Data Science', 'Backend', 'Web App'];

// New Digital Forge category colors
const categoryColors = {
  'Data Science': { bg: 'var(--accent-soft)',  border: 'var(--accent-dim)',  text: 'var(--accent)' },
  'Backend':      { bg: 'var(--violet-dim)',   border: 'rgba(192, 132, 252, 0.3)', text: 'var(--violet)' },
  'Web App':      { bg: 'rgba(255, 255, 255, 0.05)',  border: 'var(--border)',  text: 'var(--slate)' },
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'rgba(0,0,0,0.2)' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--accent-dim), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center mb-3">Portfolio</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span style={{ color: 'var(--accent)' }}>Projects</span>
          </h2>
          <p className="max-w-xl mx-auto mb-10" style={{ color: '#71717a' }}>
            Real-world projects from my GitHub — spanning data science, backend systems, and web applications.
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 justify-center">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300"
                style={
                  activeCategory === cat
                    ? {
                        background: 'var(--accent-soft)',
                        borderColor: 'var(--accent)',
                        color: 'var(--accent)',
                      }
                    : {
                        background: 'transparent',
                        borderColor: 'rgba(255,255,255,0.1)',
                        color: '#71717a',
                      }
                }
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const catStyle = categoryColors[project.category] || categoryColors['Web App'];
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="project-card flex flex-col h-full rounded-2xl overflow-hidden relative"
                  style={{ 
                    background: 'var(--card-bg)', 
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                  }}
                >

                  <div className="p-6 flex flex-col flex-grow">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-4">
                      <span
                        className="text-xs font-mono-custom px-2.5 py-1 rounded-full border font-medium"
                        style={{ background: catStyle.bg, borderColor: catStyle.border, color: catStyle.text }}
                      >
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="flex items-center gap-1 text-xs font-medium" style={{ color: '#fbbf24' }}>
                          <Star size={12} fill="currentColor" /> Featured
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-3 leading-tight transition-colors" style={{ color: '#fafafa' }}>
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm leading-relaxed flex-grow mb-5" style={{ color: '#71717a' }}>
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tech-tag">{tag}</span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-3 mt-auto pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-sm font-medium transition-all"
                        style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#a1a1aa' }}
                        onMouseEnter={e => {
                          e.currentTarget.style.background = 'var(--accent-soft)';
                          e.currentTarget.style.borderColor = 'var(--accent)';
                          e.currentTarget.style.color = 'var(--accent)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.color = '#a1a1aa';
                        }}
                      >
                        <FaGithub size={15} />
                        GitHub
                      </a>
                      {project.demo ? (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-sm font-medium transition-all"
                          style={{
                            background: 'var(--violet-dim)',
                            borderColor: 'var(--violet)',
                            color: 'var(--violet)',
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(192, 132, 252, 0.25)';
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = 'var(--violet-dim)';
                          }}
                        >
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      ) : (
                        <span className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-sm cursor-not-allowed"
                          style={{ borderColor: 'rgba(255,255,255,0.05)', color: '#3f3f46' }}
                        >
                          <ExternalLink size={14} />
                          In Progress
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View all on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/Mastan226ie"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <FaGithub size={18} />
            View all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
