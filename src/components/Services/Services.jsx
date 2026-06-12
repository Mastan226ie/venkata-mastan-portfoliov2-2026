import { motion } from 'framer-motion';
import { ServerCog, Database, BrainCircuit, Code2, ShieldCheck, Rocket } from 'lucide-react';

const services = [
  {
    icon: ServerCog,
    title: 'Backend Architecture',
    tagline: 'Scalable & Reliable APIs',
    description:
      'Designing robust server-side systems using Python, FastAPI and Flask. From RESTful API design to microservices, I build backends that scale with your product.',
    features: ['REST API Design', 'FastAPI / Flask', 'Authentication & JWT', 'Rate Limiting'],
    color: '#f97316',
    glowColor: 'rgba(249,115,22,0.12)',
  },
  {
    icon: Database,
    title: 'Database Engineering',
    tagline: 'Optimized Data Persistence',
    description:
      'Structuring and optimizing both SQL and NoSQL databases — PostgreSQL via Neon DB, MongoDB, and SQLite — for efficient querying, ACID compliance and real-time sync.',
    features: ['Schema Design', 'MongoDB & SQL', 'Neon DB (Serverless)', 'Query Optimization'],
    color: '#6366f1',
    glowColor: 'rgba(99,102,241,0.12)',
  },
  {
    icon: BrainCircuit,
    title: 'Data Science & ML',
    tagline: 'Turning Data into Decisions',
    description:
      'End-to-end data science solutions — EDA, feature engineering, model training, and deployment. Specializing in time-series forecasting and predictive analytics.',
    features: ['Pandas & NumPy', 'Scikit-learn', 'Data Visualization', 'Forecasting Models'],
    color: '#a78bfa',
    glowColor: 'rgba(167,139,250,0.12)',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    tagline: 'End-to-End Web Solutions',
    description:
      'Building complete web applications from backend to frontend. React for dynamic UIs combined with Python backends — all deployed and production-ready.',
    features: ['React / TypeScript', 'Python Backend', 'Vercel Deployment', 'REST Integration'],
    color: '#38bdf8',
    glowColor: 'rgba(56,189,248,0.12)',
  },
  {
    icon: ShieldCheck,
    title: 'API Integration',
    tagline: 'Connect Everything',
    description:
      'Integrating third-party APIs, building data pipelines, and ensuring secure, efficient data flows between services, databases, and frontends.',
    features: ['3rd-Party APIs', 'Webhooks', 'Data Pipelines', 'Authentication'],
    color: '#10b981',
    glowColor: 'rgba(16,185,129,0.12)',
  },
  {
    icon: Rocket,
    title: 'ML Model Deployment',
    tagline: 'From Notebook to Production',
    description:
      'Packaging machine learning models into production-ready APIs. FastAPI-powered inference endpoints, model versioning, and real-time prediction serving.',
    features: ['Model Packaging', 'FastAPI Serving', 'Prediction Endpoints', 'Performance Tuning'],
    color: '#fbbf24',
    glowColor: 'rgba(251,191,36,0.12)',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(99,102,241,0.4), rgba(249,115,22,0.3), transparent)' }}
      />
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'rgba(249,115,22,0.04)' }}
      />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: 'rgba(99,102,241,0.04)' }}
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
          <div className="section-label justify-center mb-3">What I Do</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="glow-text">Services</span>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: '#71717a' }}>
            From data pipelines to deployed APIs — I build reliable, performant solutions end-to-end.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass-panel service-card glass-panel-hover p-7 flex flex-col"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 relative overflow-hidden"
                  style={{
                    background: `${service.color}16`,
                    border: `1px solid ${service.color}28`,
                  }}
                >
                  <Icon size={26} style={{ color: service.color }} />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at center, ${service.color}20, transparent 70%)`,
                    }}
                  />
                </div>

                {/* Title & tagline */}
                <div className="mb-3">
                  <h3 className="text-lg font-bold mb-1" style={{ color: '#fafafa' }}>{service.title}</h3>
                  <span
                    className="text-xs font-mono-custom font-medium"
                    style={{ color: service.color }}
                  >
                    {service.tagline}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-5 flex-grow" style={{ color: '#71717a' }}>
                  {service.description}
                </p>

                {/* Feature bullets */}
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs" style={{ color: '#a1a1aa' }}>
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: service.color }}
                      />
                      {feat}
                    </div>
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
