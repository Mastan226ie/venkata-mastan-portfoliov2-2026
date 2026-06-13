import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SiPython, SiFlask, SiFastapi, SiPostgresql, SiMongodb, SiReact, SiTypescript, SiPandas, SiNumpy, SiGit } from 'react-icons/si';
import { FaDatabase, FaBrain } from 'react-icons/fa';

const skills = [
  { name: 'Python', icon: <SiPython size={45} color="#3776AB" /> },
  { name: 'Flask', icon: <SiFlask size={45} color="#fafafa" /> },
  { name: 'FastAPI', icon: <SiFastapi size={45} color="#009688" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql size={45} color="#4169E1" /> },
  { name: 'MongoDB', icon: <SiMongodb size={45} color="#47A248" /> },
  { name: 'Neon DB', icon: <FaDatabase size={45} color="#34d399" /> },
  { name: 'React', icon: <SiReact size={45} color="#61DAFB" /> },
  { name: 'TypeScript', icon: <SiTypescript size={45} color="#3178C6" /> },
  { name: 'Pandas', icon: <SiPandas size={45} color="#E70488" /> },
  { name: 'NumPy', icon: <SiNumpy size={45} color="#4DABCF" /> },
  { name: 'Machine Learning', icon: <FaBrain size={45} color="#a78bfa" /> },
  { name: 'Git', icon: <SiGit size={45} color="#F05032" /> },
];

const experience = [
  {
    role: 'Software Developer Intern',
    company: 'Multivrselab Private Limited',
    location: 'Visakhapatnam, India',
    period: 'Oct 2025 – Apr 2026',
    bullets: [
      'Built and maintained full-stack web applications, achieving intermediate-level proficiency.',
      'Implemented unit and integration testing using the Jest framework to ensure code reliability.',
      'Collaborated with the development team to optimize workflows and deliver high-quality software.',
      'Completed all project tasks with strong dedication and consistent on-time delivery.',
    ],
    color: 'var(--amber)',
  },
  {
    role: 'Data Science Intern',
    company: 'Codec Technologies',
    location: 'Visakhapatnam, India',
    period: 'May 2025 – Jul 2025',
    bullets: [
      'Performed data analysis, preprocessing, and visualization using Pandas, NumPy, and Matplotlib.',
      'Assisted in building predictive models to generate actionable business insights.',
      'Collaborated with cross-functional teams to optimize data pipelines and improve efficiency.',
    ],
    color: 'var(--emerald)',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const About = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-3">About Me</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who <span style={{ color: 'var(--accent)' }}>I Am</span>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: '#71717a' }}>
            A passionate builder at the intersection of backend engineering, data science, and AI.
          </p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">

          {/* Bio Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-2xl glass-panel-hover"
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
          >
            <h3 className="text-lg mb-6 tracking-wide font-bold" style={{ color: 'var(--accent)' }}>
              // My Story
            </h3>
            <p className="leading-relaxed mb-5" style={{ color: '#a1a1aa' }}>
              I'm <span className="font-semibold" style={{ color: '#fafafa' }}>Venkata Mastan Mudigonda</span>, a B.Tech Computer Science
              student at <span style={{ color: '#fafafa' }}>Andhra University College of Engineering, Visakhapatnam</span>,
              graduating in 2027. My journey started with a curiosity for how systems work
              at scale — that curiosity evolved into a deep passion for backend architecture and data intelligence.
            </p>
            <p className="leading-relaxed mb-5" style={{ color: '#71717a' }}>
              I specialize in building <span style={{ color: '#d4d4d8' }}>robust RESTful APIs</span> with
              FastAPI and Flask, structuring efficient databases (SQL, MongoDB, Neon DB), and building
              ML-powered applications that solve real problems.
            </p>
            <p className="leading-relaxed" style={{ color: '#71717a' }}>
              With internship experience in both software development and data science, I thrive at
              turning complex requirements into clean, scalable code. Currently seeking roles where I
              can contribute to impactful products.
            </p>

            {/* Education badges */}
            <div className="mt-8 space-y-4">
              {/* B.Tech */}
              <div className="flex items-start gap-4 p-4 rounded-xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Layers size={18} />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start flex-wrap gap-1">
                    <div className="font-semibold text-sm" style={{ color: '#fafafa' }}>
                      B.Tech in Computer Science &amp; Engineering
                    </div>
                    <span className="font-mono-custom text-[10px] px-1.5 py-0.5 rounded"
                      style={{
                        color: 'var(--accent)',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-dim)',
                      }}
                    >
                      2024 – Present
                    </span>
                  </div>
                  <div className="text-xs mt-1" style={{ color: '#71717a' }}>
                    Andhra University College of Engineering, Visakhapatnam
                  </div>
                </div>
              </div>

              {/* Diploma */}
              <div className="flex items-start gap-4 p-4 rounded-xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--violet-dim)', color: 'var(--violet)' }}
                >
                  <Layers size={18} />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start flex-wrap gap-1">
                    <div className="font-semibold text-sm" style={{ color: '#fafafa' }}>
                      Diploma in Computer Science
                    </div>
                    <span className="font-mono-custom text-[10px] px-1.5 py-0.5 rounded"
                      style={{
                        color: 'var(--violet)',
                        background: 'var(--violet-soft)',
                        border: '1px solid var(--violet-dim)',
                      }}
                    >
                      2021 – 2024
                    </span>
                  </div>
                  <div className="text-xs mt-1 flex flex-wrap items-center gap-x-2 gap-y-1" style={{ color: '#71717a' }}>
                    <span>AANM &amp; VVRSR Polytechnic</span>
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-bold"
                      style={{
                        color: 'var(--violet)',
                        background: 'var(--violet-dim)',
                      }}
                    >
                      🏆 96%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience Timeline */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.2}
          >
            <h3 className="text-lg mb-6 tracking-wide font-bold" style={{ color: 'var(--accent)' }}>
              // Experience
            </h3>
            <div className="flex flex-col gap-0 relative">
              <div className="absolute left-[5px] top-3 bottom-3 w-px"
                style={{ background: 'linear-gradient(to bottom, var(--accent), var(--violet), transparent)' }}
              />
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  className="relative pl-10 pb-10 last:pb-0"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                >
                  <div
                    className="timeline-dot absolute left-0 top-1"
                    style={{ background: exp.color, boxShadow: `0 0 12px var(--accent-dim)` }}
                  />
                  <div className="p-6 rounded-2xl glass-panel-hover" style={{ 
                    background: 'var(--card-bg)', 
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                  }}>
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h4 className="font-bold" style={{ color: '#fafafa' }}>{exp.role}</h4>
                      <span
                        className="font-mono-custom text-xs px-2 py-0.5 rounded"
                        style={{
                          color: 'var(--accent)',
                          background: 'var(--accent-soft)',
                          border: '1px solid var(--accent-dim)',
                        }}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <div className="mb-3">
                      <div className="text-sm font-semibold" style={{ color: exp.color }}>
                        {exp.company}
                      </div>
                      <div className="text-xs mt-0.5 font-mono-custom" style={{ color: '#52525b' }}>
                        📍 {exp.location}
                      </div>
                    </div>
                    <ul className="flex flex-col gap-1.5">
                      {exp.bullets.map((point, bi) => (
                        <li key={bi} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: '#71717a' }}>
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills Marquee */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 w-full mx-auto"
        >
          <div className="glass-panel py-6 overflow-hidden relative" style={{ background: 'rgba(9, 9, 11, 0.7)', borderRadius: '32px' }}>
            <div className="marquee-container">
              <div className="marquee-content gap-16 px-8 items-center">
                {/* Duplicate the list twice for seamless looping */}
                {[...skills, ...skills].map((skill, i) => (
                  <div
                    key={i}
                    className="cursor-pointer flex flex-col items-center gap-3 transition-all duration-300 drop-shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:-translate-y-2 flex-shrink-0 w-24"
                    title={skill.name}
                  >
                    {skill.icon}
                    <span className="text-xs font-medium text-zinc-400 tracking-wider whitespace-nowrap transition-colors duration-300 hover:text-[var(--accent)]">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
