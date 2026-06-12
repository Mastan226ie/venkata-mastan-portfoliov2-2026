import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const socials = [
  {
    icon: Mail,
    label: 'Email',
    value: 'venkatamastan.mudigonda@gmail.com',
    href: 'mailto:venkatamastan.mudigonda@gmail.com',
    color: '#f97316',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'venkatamastan-mudigonda1326',
    href: 'https://linkedin.com/in/venkatamastan-mudigonda1326',
    color: '#0A66C2',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/Mastan226ie',
    href: 'https://github.com/Mastan226ie',
    color: '#e4e4e7',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus]     = useState(null);
  const [sending, setSending]   = useState(false);

  const handleChange  = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const dataToSubmit = new FormData(e.target);
      dataToSubmit.append("access_key", "1d461b44-a17b-4ec7-9cfb-b3eae65f01e1");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: dataToSubmit
      });

      const resData = await response.json();
      if (resData.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Error submitting contact form", error);
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(249,115,22,0.4), rgba(16,185,129,0.3), transparent)' }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(249,115,22,0.025)' }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center mb-3">Let's Connect</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="glow-text">Touch</span>
          </h2>
          <p className="max-w-xl mx-auto" style={{ color: '#71717a' }}>
            Have a project in mind or want to discuss opportunities? I'm always open to a conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left: Info + Socials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="glass-panel p-6 mb-2">
              <h3 className="font-orbitron text-sm mb-4 tracking-wider" style={{ color: 'var(--amber)' }}>
                // Contact Info
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#71717a' }}>
                I'm currently available for freelance projects, internships, and full-time roles.
                Don't hesitate to reach out — I respond within 24 hours.
              </p>
            </div>

            {socials.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                  whileHover={{ x: 4 }}
                  className="glass-panel glass-panel-hover p-5 flex items-center gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: `${s.color}14`,
                      border: `1px solid ${s.color}28`,
                    }}
                  >
                    <Icon size={20} style={{ color: s.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm mb-0.5" style={{ color: '#fafafa' }}>{s.label}</div>
                    <div className="text-xs truncate" style={{ color: '#71717a' }}>{s.value}</div>
                  </div>
                </motion.a>
              );
            })}

            {/* Availability status */}
            <div className="glass-panel p-4 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: 'var(--emerald)' }} />
              <span className="text-sm" style={{ color: '#71717a' }}>
                <span className="font-medium" style={{ color: 'var(--emerald)' }}>Available</span> — Open to opportunities
              </span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 glass-panel p-8"
          >
            <h3 className="font-orbitron text-sm mb-6 tracking-wider" style={{ color: 'var(--amber)' }}>
              // Send a Message
            </h3>

            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-center gap-3 p-4 rounded-xl"
                style={{
                  background: 'rgba(16,185,129,0.08)',
                  border: '1px solid rgba(16,185,129,0.28)',
                  color: 'var(--emerald)',
                }}
              >
                <CheckCircle size={18} />
                <span className="text-sm">Message sent! I'll get back to you soon.</span>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-center gap-3 p-4 rounded-xl"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.28)',
                  color: '#ef4444',
                }}
              >
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span className="text-sm">Something went wrong. Please try again or email me directly!</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-medium uppercase tracking-wider" style={{ color: '#71717a' }}>
                    Your Name
                  </label>
                  <input
                    id="name" name="name" type="text" required
                    value={formData.name} onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-medium uppercase tracking-wider" style={{ color: '#71717a' }}>
                    Email Address
                  </label>
                  <input
                    id="email" name="email" type="email" required
                    value={formData.email} onChange={handleChange}
                    placeholder="john@company.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-medium uppercase tracking-wider" style={{ color: '#71717a' }}>
                  Subject
                </label>
                <input
                  id="subject" name="subject" type="text" required
                  value={formData.subject} onChange={handleChange}
                  placeholder="Project Collaboration / Job Opportunity"
                  className="form-input"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-medium uppercase tracking-wider" style={{ color: '#71717a' }}>
                  Message
                </label>
                <textarea
                  id="message" name="message" rows="5" required
                  value={formData.message} onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className="form-input resize-none"
                />
              </div>

              <div className="flex justify-end">
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
