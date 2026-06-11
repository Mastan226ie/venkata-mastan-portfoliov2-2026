import { motion } from 'framer-motion';
import { ServerCog, Database, BrainCircuit } from 'lucide-react';

const services = [
  {
    icon: ServerCog,
    title: 'Backend Engineering',
    description:
      'Building server-side systems using Python, FastAPI, and Flask. REST API design, authentication, rate limiting, and deployment-ready backends.',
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
    <section id="services" className="py-24" style={{ borderTop: '1px solid #1a1a1a' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="section-label mb-2">Capabilities</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">What I Build</h2>
          <p className="text-sm" style={{ color: '#52525b' }}>
            Core areas I work in — from APIs to data pipelines.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-panel service-card p-6 flex flex-col"
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: '#1a1a1a',
                    border: '1px solid #222',
                    color: 'var(--amber)',
                  }}
                >
                  <Icon size={20} />
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold mb-2" style={{ color: '#e4e4e7' }}>
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-4 flex-grow" style={{ color: '#52525b' }}>
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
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
