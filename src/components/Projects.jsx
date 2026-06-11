import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Sales Analysis & Forecasting',
    description:
      'Time-series forecasting model predicting future sales trends. FastAPI backend serving predictions via RESTful endpoints for business intelligence.',
    tags: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'ML'],
    github: 'https://github.com/Mastan226ie/Sales-Analysis-nd-Forecasting',
    demo: null,
    category: 'Data Science',
  },
  {
    id: 2,
    title: 'SramanSneakyQR',
    description:
      'QR code utility built with TypeScript. Dynamic QR generation, scanning, and a clean responsive UI deployed on Vercel.',
    tags: ['TypeScript', 'React', 'Vite', 'Vercel'],
    github: 'https://github.com/Mastan226ie/Sraman-sneakyQR',
    demo: 'https://sraman-sneaky-qr.vercel.app',
    category: 'Web App',
  },
  {
    id: 3,
    title: 'Portfolio v1',
    description:
      'First version of my personal portfolio showcasing projects, skills, and contact info with a modern dark design.',
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/Mastan226ie/venkatamastan-mudigonda-portfolio',
    demo: 'https://mastan-mudigonda-portfolio.vercel.app',
    category: 'Web App',
  },
  {
    id: 4,
    title: 'Mapras Weather App',
    description:
      'Real-time weather application fetching live data from a weather API. Displays temperature, humidity, and forecasts.',
    tags: ['React', 'JavaScript', 'Weather API', 'Vercel'],
    github: 'https://github.com/Mastan226ie/mapras-weather-app',
    demo: 'https://mapras-weather-app.vercel.app',
    category: 'Web App',
  },
  {
    id: 5,
    title: 'Trajecta',
    description:
      'TypeScript trajectory tracking application focused on data processing and visualization with a modern component architecture.',
    tags: ['TypeScript', 'React', 'Data Visualization'],
    github: 'https://github.com/Mastan226ie/Trajecta',
    demo: null,
    category: 'Data Science',
  },
  {
    id: 6,
    title: 'BlogPost Web App',
    description:
      'Flask-based blog platform with full CRUD, user authentication, rich-text editor, and SQL database persistence.',
    tags: ['Python', 'Flask', 'SQL', 'Bootstrap'],
    github: 'https://github.com/Mastan226ie/BlogPost',
    demo: null,
    category: 'Backend',
  },
];

const CATEGORIES = ['All', 'Data Science', 'Backend', 'Web App'];

const btnBase = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  padding: '8px',
  borderRadius: '5px',
  fontSize: '0.75rem',
  fontWeight: 500,
  textDecoration: 'none',
  transition: 'border-color 0.15s ease, color 0.15s ease',
  cursor: 'pointer',
  border: '1px solid #252525',
  background: 'transparent',
  color: '#5a5a5a',
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" style={{ padding: '80px 0', borderTop: '1px solid #1c1c1c' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-label" style={{ marginBottom: '8px' }}>Work</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#f4f4f5', marginBottom: '8px' }}>Projects</h2>
          <p style={{ fontSize: '0.875rem', color: '#4a4a4a', marginBottom: '20px' }}>
            Real projects from GitHub — data science, backend, and web.
          </p>

          {/* Filter tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '5px',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  border: '1px solid',
                  borderColor: activeCategory === cat ? '#f97316' : '#252525',
                  background: activeCategory === cat ? 'rgba(249,115,22,0.08)' : 'transparent',
                  color: activeCategory === cat ? '#f97316' : '#4a4a4a',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, delay: index * 0.04 }}
                className="glass-panel project-card"
                style={{ display: 'flex', flexDirection: 'column', padding: '20px' }}
              >
                {/* Category tag */}
                <div style={{ marginBottom: '12px' }}>
                  <span style={{
                    fontSize: '0.68rem',
                    fontFamily: 'JetBrains Mono, monospace',
                    background: '#181818',
                    border: '1px solid #252525',
                    color: '#4a4a4a',
                    borderRadius: '3px',
                    padding: '2px 7px',
                  }}>
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#e4e4e7', marginBottom: '8px', lineHeight: 1.4 }}>
                  {project.title}
                </h3>

                {/* Description */}
                <p style={{ fontSize: '0.825rem', lineHeight: 1.65, color: '#5a5a5a', marginBottom: '14px', flexGrow: 1 }}>
                  {project.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '14px' }}>
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid #1c1c1c', paddingTop: '12px' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={btnBase}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#8a8a8a'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#252525'; e.currentTarget.style.color = '#5a5a5a'; }}
                  >
                    <FaGithub size={13} />
                    Code
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={btnBase}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#8a8a8a'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#252525'; e.currentTarget.style.color = '#5a5a5a'; }}
                    >
                      <ExternalLink size={12} />
                      Demo
                    </a>
                  ) : (
                    <div style={{ ...btnBase, cursor: 'default', opacity: 0.3 }}>
                      No demo
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ marginTop: '40px' }}
        >
          <a
            href="https://github.com/Mastan226ie"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <FaGithub size={14} />
            More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
