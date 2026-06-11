import { motion } from 'framer-motion';
import { ServerCog, Database, BrainCircuit } from 'lucide-react';

const services = [
  {
    icon: ServerCog,
    title: 'Backend Engineering',
    description:
      'Building server-side systems with Python, FastAPI, and Flask. REST API design, authentication, rate limiting, and deployment-ready backends.',
    tags: ['FastAPI', 'Flask', 'REST APIs', 'JWT Auth'],
  },
  {
    icon: BrainCircuit,
    title: 'Data Science & ML',
    description:
      'End-to-end data science — EDA, feature engineering, model training, and serving predictions via APIs. Focus on time-series and predictive analytics.',
    tags: ['Pandas', 'NumPy', 'Scikit-learn', 'Forecasting'],
  },
  {
    icon: Database,
    title: 'Database & Integration',
    description:
      'Designing and optimizing SQL and NoSQL databases. Connecting services through third-party APIs, data pipelines, and efficient query design.',
    tags: ['PostgreSQL', 'MongoDB', 'Neon DB', 'Pipelines'],
  },
];

const Services = () => {
  return (
    <section id="services" style={{ padding: '80px 0', borderTop: '1px solid #1c1c1c' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-label" style={{ marginBottom: '8px' }}>Capabilities</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#f4f4f5', marginBottom: '8px' }}>What I Build</h2>
          <p style={{ fontSize: '0.875rem', color: '#4a4a4a' }}>
            Core areas I work in — from APIs to data pipelines.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.09 }}
                className="glass-panel service-card"
                style={{ padding: '22px', display: 'flex', flexDirection: 'column' }}
              >
                {/* Icon */}
                <div style={{
                  width: '38px', height: '38px',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: '#1a1a1a',
                  border: '1px solid #252525',
                  color: 'var(--amber)',
                  marginBottom: '16px',
                  flexShrink: 0,
                }}>
                  <Icon size={18} />
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '0.925rem', fontWeight: 600, color: '#e4e4e7', marginBottom: '8px' }}>
                  {service.title}
                </h3>

                {/* Description */}
                <p style={{ fontSize: '0.825rem', lineHeight: 1.65, color: '#5a5a5a', marginBottom: '16px', flexGrow: 1 }}>
                  {service.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {service.tags.map((tag, i) => (
                    <span key={i} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
