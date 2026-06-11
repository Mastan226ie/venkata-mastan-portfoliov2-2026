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
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'venkatamastan-mudigonda1326',
    href: 'https://linkedin.com/in/venkatamastan-mudigonda1326',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/Mastan226ie',
    href: 'https://github.com/Mastan226ie',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus]     = useState(null);
  const [sending, setSending]   = useState(false);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      const dataToSubmit = new FormData(e.target);
      dataToSubmit.append('access_key', '1d461b44-a17b-4ec7-9cfb-b3eae65f01e1');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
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
      console.error('Contact form error:', error);
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-24" style={{ borderTop: '1px solid #1a1a1a' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="section-label mb-2">Contact</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Get In Touch</h2>
          <p className="text-sm" style={{ color: '#52525b' }}>
            Open to internships, roles, and interesting projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left: Info + Socials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <p className="text-sm leading-relaxed" style={{ color: '#52525b' }}>
              I'm currently available for freelance projects, internships, and full-time roles.
              I typically respond within 24 hours.
            </p>

            <div className="space-y-2 mt-2">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-2 group"
                    style={{ color: '#52525b', textDecoration: 'none' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#a1a1aa'}
                    onMouseLeave={e => e.currentTarget.style.color = '#52525b'}
                  >
                    <Icon size={15} />
                    <span className="text-sm">{s.value}</span>
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2 mt-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--emerald)' }} />
              <span className="text-xs" style={{ color: '#3f3f46' }}>Available now</span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3 glass-panel p-6"
          >
            {status === 'success' && (
              <div
                className="mb-5 flex items-center gap-2 p-3 rounded text-sm"
                style={{ background: '#111', border: '1px solid #1e3a2a', color: 'var(--emerald)' }}
              >
                <CheckCircle size={15} />
                Message sent — I'll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div
                className="mb-5 flex items-center gap-2 p-3 rounded text-sm"
                style={{ background: '#111', border: '1px solid #3a1e1e', color: '#f87171' }}
              >
                Something went wrong. Please email me directly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs" style={{ color: '#3f3f46' }}>Name</label>
                  <input
                    id="name" name="name" type="text" required
                    value={formData.name} onChange={handleChange}
                    placeholder="Your name"
                    className="form-input"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs" style={{ color: '#3f3f46' }}>Email</label>
                  <input
                    id="email" name="email" type="email" required
                    value={formData.email} onChange={handleChange}
                    placeholder="you@email.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs" style={{ color: '#3f3f46' }}>Subject</label>
                <input
                  id="subject" name="subject" type="text" required
                  value={formData.subject} onChange={handleChange}
                  placeholder="What's this about?"
                  className="form-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs" style={{ color: '#3f3f46' }}>Message</label>
                <textarea
                  id="message" name="message" rows="5" required
                  value={formData.message} onChange={handleChange}
                  placeholder="Tell me about your project or role..."
                  className="form-input resize-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
