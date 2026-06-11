import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: 'Sales Analysis & Forecasting',
    description:
      'Time-series forecasting model predicting future sales trends using historical data. Built a FastAPI backend serving predictions via RESTful endpoints.',
    tags: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'ML'],
    github: 'https://github.com/Mastan226ie/Sales-Analysis-nd-Forecasting',
    demo: null,
    category: 'Data Science',
  },
  {
    id: 2,
    title: 'SramanSneakyQR',
    description:
      'A QR code utility built with TypeScript. Features dynamic QR generation, scanning, and a clean responsive UI deployed on Vercel.',
    tags: ['TypeScript', 'React', 'Vite', 'Vercel'],
    github: 'https://github.com/Mastan226ie/Sraman-sneakyQR',
    demo: 'https://sraman-sneaky-qr.vercel.app',
    category: 'Web App',
  },
  {
    id: 3,
    title: 'Portfolio v1',
    description:
      'First version of my personal portfolio. Showcases projects, skills, and contact info with a modern design.',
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
      'TypeScript-powered trajectory tracking application focused on data processing and visualization with a modern component architecture.',
    tags: ['TypeScript', 'React', 'Data Visualization'],
    github: 'https://github.com/Mastan226ie/Trajecta',
    demo: null,
    category: 'Data Science',
  },
  {
    id: 6,
    title: 'BlogPost Web App',
    description:
      'Flask-based blog platform with full CRUD operations, user authentication, rich-text editor, and SQL persistence.',
    tags: ['Python', 'Flask', 'SQL', 'Bootstrap'],
    github: 'https://github.com/Mastan226ie/BlogPost',
    demo: null,
    category: 'Backend',
  },
];

const CATEGORIES = ['All', 'Data Science', 'Backend', 'Web App'];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24" style={{ borderTop: '1px solid #1a1a1a' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="section-label mb-2">Work</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Projects</h2>
          <p className="text-sm" style={{ color: '#52525b' }}>
            Real projects from GitHub — data science, backend, and web apps.
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mt-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded text-sm font-medium border transition-all"
                style={
                  activeCategory === cat
                    ? {
                        background: '#1a1a1a',
                        borderColor: '#333',
                        color: '#fafafa',
                      }
                    : {
                        background: 'transparent',
                        borderColor: '#1a1a1a',
                        color: '#52525b',
                      }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass-panel project-card flex flex-col h-full p-5"
              >
                {/* Header row */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-mono-custom px-2 py-0.5 rounded"
                    style={{ background: '#1a1a1a', color: '#52525b', border: '1px solid #222' }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold mb-2 leading-snug" style={{ color: '#e4e4e7' }}>
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed flex-grow mb-4" style={{ color: '#52525b' }}>
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid #1a1a1a' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded text-xs font-medium transition-colors"
                    style={{ border: '1px solid #222', color: '#71717a' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#a1a1aa'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.color = '#71717a'; }}
                  >
                    <FaGithub size={13} />
                    Code
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded text-xs font-medium transition-colors"
                      style={{ border: '1px solid #222', color: '#71717a' }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#a1a1aa'; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.color = '#71717a'; }}
                    >
                      <ExternalLink size={12} />
                      Demo
                    </a>
                  ) : (
                    <span
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded text-xs cursor-not-allowed"
                      style={{ border: '1px solid #1a1a1a', color: '#2a2a2a' }}
                    >
                      No demo
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View all on GitHub */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10"
        >
          <a
            href="https://github.com/Mastan226ie"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <FaGithub size={15} />
            More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
