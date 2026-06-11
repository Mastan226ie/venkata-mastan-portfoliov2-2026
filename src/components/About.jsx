import { motion } from 'framer-motion';

const skills = [
  'Python', 'FastAPI', 'Flask', 'SQL', 'MongoDB', 'Neon DB',
  'React', 'TypeScript', 'Pandas', 'NumPy', 'Machine Learning', 'Git',
];

const experience = [
  {
    role: 'Software Developer Intern',
    company: 'Multivrselab Private Limited',
    location: 'Visakhapatnam, India',
    period: 'Oct 2025 – Apr 2026',
    bullets: [
      'Built and maintained full-stack web applications, achieving intermediate-level proficiency.',
      'Implemented unit and integration testing using Jest to ensure code reliability.',
      'Collaborated with the development team to optimize workflows and deliver quality software.',
      'Completed all project tasks with consistent on-time delivery.',
    ],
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
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

const About = () => {
  return (
    <section id="about" className="py-24" style={{ borderTop: '1px solid #1a1a1a' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mb-16"
        >
          <div className="section-label mb-2">About</div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Who I Am
          </h2>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* Bio */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="leading-relaxed mb-4" style={{ color: '#71717a' }}>
              I'm <span className="font-medium" style={{ color: '#e4e4e7' }}>Venkata Mastan Mudigonda</span>, a B.Tech
              Computer Science student at Andhra University College of Engineering, Visakhapatnam.
              My interest in how large systems work led me into backend development and data science.
            </p>
            <p className="leading-relaxed mb-4" style={{ color: '#71717a' }}>
              I build RESTful APIs with FastAPI and Flask, work with SQL and NoSQL databases, and
              have experience building ML-powered applications. I'm comfortable working across the stack
              when needed.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: '#71717a' }}>
              I've completed two internships — one in software development and one in data science —
              where I contributed to real products and learned to write maintainable, production-ready code.
            </p>

            {/* Education */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4 py-3" style={{ borderBottom: '1px solid #1a1a1a' }}>
                <div>
                  <div className="text-sm font-medium" style={{ color: '#e4e4e7' }}>B.Tech in Computer Science & Engineering</div>
                  <div className="text-xs mt-0.5" style={{ color: '#52525b' }}>Andhra University College of Engineering, Visakhapatnam</div>
                </div>
                <div className="text-xs font-mono-custom flex-shrink-0" style={{ color: '#52525b' }}>2024 – Present</div>
              </div>
              <div className="flex items-start justify-between gap-4 py-3">
                <div>
                  <div className="text-sm font-medium" style={{ color: '#e4e4e7' }}>Diploma in Computer Science</div>
                  <div className="text-xs mt-0.5 flex items-center gap-2" style={{ color: '#52525b' }}>
                    <span>AANM & VVRSR Polytechnic</span>
                    <span className="text-xs font-medium" style={{ color: 'var(--emerald)' }}>96%</span>
                  </div>
                </div>
                <div className="text-xs font-mono-custom flex-shrink-0" style={{ color: '#52525b' }}>2021 – 2024</div>
              </div>
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.1}
          >
            <h3 className="text-sm font-medium mb-6" style={{ color: '#52525b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Experience
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div
                className="absolute left-[4px] top-2 bottom-2 w-px"
                style={{ background: '#1e1e1e' }}
              />
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  className="relative pl-8 pb-8 last:pb-0"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <div className="timeline-dot absolute left-0 top-1.5" />
                  <div className="mb-1 flex items-start justify-between flex-wrap gap-2">
                    <h4 className="text-sm font-semibold" style={{ color: '#e4e4e7' }}>{exp.role}</h4>
                    <span className="text-xs font-mono-custom" style={{ color: '#3f3f46' }}>{exp.period}</span>
                  </div>
                  <div className="text-xs mb-3" style={{ color: '#52525b' }}>
                    {exp.company} · {exp.location}
                  </div>
                  <ul className="space-y-1.5">
                    {exp.bullets.map((point, bi) => (
                      <li key={bi} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: '#71717a' }}>
                        <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#3f3f46' }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-medium mb-5" style={{ color: '#52525b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="skill-badge"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
