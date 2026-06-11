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
      'Built and maintained full-stack web applications.',
      'Implemented unit and integration testing using Jest.',
      'Collaborated with the team to optimize workflows and ensure on-time delivery.',
    ],
  },
  {
    role: 'Data Science Intern',
    company: 'Codec Technologies',
    location: 'Visakhapatnam, India',
    period: 'May 2025 – Jul 2025',
    bullets: [
      'Performed data analysis and visualization using Pandas, NumPy, and Matplotlib.',
      'Assisted in building predictive models for business insights.',
      'Optimized data pipelines and collaborated with cross-functional teams.',
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.45, delay: i * 0.07, ease: 'easeOut' },
  }),
};

const About = () => {
  return (
    <section id="about" style={{ padding: '80px 0', borderTop: '1px solid #1c1c1c' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{ marginBottom: '48px' }}
        >
          <div className="section-label" style={{ marginBottom: '8px' }}>About</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#f4f4f5', margin: 0 }}>
            Who I Am
          </h2>
        </motion.div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">

          {/* Bio + Education */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p style={{ lineHeight: 1.75, marginBottom: '14px', color: '#636363', fontSize: '0.925rem' }}>
              I'm <span style={{ color: '#d4d4d8', fontWeight: 500 }}>Venkata Mastan Mudigonda</span>, a B.Tech
              Computer Science student at Andhra University College of Engineering, Visakhapatnam.
              My interest in how large systems work led me into backend development and data science.
            </p>
            <p style={{ lineHeight: 1.75, marginBottom: '14px', color: '#636363', fontSize: '0.925rem' }}>
              I build RESTful APIs with FastAPI and Flask, work with SQL and NoSQL databases, and
              have experience shipping ML-powered applications. I'm comfortable working across the full stack when needed.
            </p>
            <p style={{ lineHeight: 1.75, marginBottom: '36px', color: '#636363', fontSize: '0.925rem' }}>
              Two internships — software development and data science — helped me write maintainable,
              production-ready code and collaborate on real products.
            </p>

            {/* Education */}
            <div style={{ borderTop: '1px solid #1c1c1c' }}>
              <div style={{ padding: '14px 0', borderBottom: '1px solid #1c1c1c', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#d4d4d8' }}>B.Tech in Computer Science & Engineering</div>
                  <div style={{ fontSize: '0.78rem', marginTop: '3px', color: '#4a4a4a' }}>Andhra University College of Engineering, Visakhapatnam</div>
                </div>
                <div style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', color: '#3a3a3a', whiteSpace: 'nowrap' }}>2024 – Present</div>
              </div>
              <div style={{ padding: '14px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: '#d4d4d8' }}>Diploma in Computer Science</div>
                  <div style={{ fontSize: '0.78rem', marginTop: '3px', color: '#4a4a4a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>AANM & VVRSR Polytechnic</span>
                    <span style={{ color: 'var(--emerald)', fontWeight: 500, fontSize: '0.72rem' }}>96%</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace', color: '#3a3a3a', whiteSpace: 'nowrap' }}>2021 – 2024</div>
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
            <div style={{ fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3a3a3a', marginBottom: '20px' }}>
              Experience
            </div>

            <div style={{ position: 'relative' }}>
              {/* Timeline line */}
              <div style={{ position: 'absolute', left: '4px', top: '6px', bottom: '6px', width: '1px', background: '#1e1e1e' }} />

              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  style={{ position: 'relative', paddingLeft: '24px', paddingBottom: i < experience.length - 1 ? '32px' : 0 }}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  {/* Dot */}
                  <div style={{
                    position: 'absolute', left: 0, top: '5px',
                    width: '9px', height: '9px', borderRadius: '50%',
                    background: i === 0 ? 'var(--amber)' : '#2a2a2a',
                    border: i === 0 ? 'none' : '1px solid #333',
                    flexShrink: 0,
                  }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4px', marginBottom: '3px' }}>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#e4e4e7', margin: 0 }}>{exp.role}</h4>
                    <span style={{ fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', color: '#3a3a3a' }}>{exp.period}</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#4a4a4a', marginBottom: '10px' }}>
                    {exp.company} · {exp.location}
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {exp.bullets.map((point, bi) => (
                      <li key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.825rem', lineHeight: 1.6, color: '#5a5a5a' }}>
                        <span style={{ marginTop: '7px', width: '3px', height: '3px', borderRadius: '50%', background: '#333', flexShrink: 0 }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech Stack */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3a3a3a', marginBottom: '14px' }}>
            Tech Stack
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {skills.map((skill, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.025 }}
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
