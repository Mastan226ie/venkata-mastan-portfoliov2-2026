import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const socials = [
  { icon: Mail,       label: 'Email',    value: 'venkatamastan.mudigonda@gmail.com',         href: 'mailto:venkatamastan.mudigonda@gmail.com' },
  { icon: FaLinkedin, label: 'LinkedIn', value: '/in/venkatamastan-mudigonda1326',            href: 'https://linkedin.com/in/venkatamastan-mudigonda1326' },
  { icon: FaGithub,   label: 'GitHub',   value: 'github.com/Mastan226ie',                    href: 'https://github.com/Mastan226ie' },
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
        body: dataToSubmit,
      });

      const resData = await response.json();
      if (resData.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 6000);
    }
  };

  const labelStyle = { fontSize: '0.75rem', color: '#3a3a3a', display: 'block', marginBottom: '5px' };
  const inputGroupStyle = { display: 'flex', flexDirection: 'column' };

  return (
    <section id="contact" style={{ padding: '80px 0', borderTop: '1px solid #1c1c1c' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '48px' }}
        >
          <div className="section-label" style={{ marginBottom: '8px' }}>Contact</div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#f4f4f5', marginBottom: '8px' }}>Get In Touch</h2>
          <p style={{ fontSize: '0.875rem', color: '#4a4a4a' }}>
            Open to internships, roles, and interesting projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-2"
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: '#5a5a5a' }}>
              I'm available for freelance work, internships, and full-time roles.
              Usually respond within a day.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    target={s.label !== 'Email' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '10px 0',
                      color: '#5a5a5a',
                      textDecoration: 'none',
                      fontSize: '0.825rem',
                      borderBottom: '1px solid #1c1c1c',
                      transition: 'color 0.15s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#a1a1aa'}
                    onMouseLeave={e => e.currentTarget.style.color = '#5a5a5a'}
                  >
                    <Icon size={13} style={{ flexShrink: 0 }} />
                    {s.value}
                  </a>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--emerald)', display: 'inline-block' }} />
              <span style={{ fontSize: '0.78rem', color: '#3a3a3a' }}>Available now</span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-3 glass-panel"
            style={{ padding: '24px' }}
          >
            {status === 'success' && (
              <div style={{
                marginBottom: '20px',
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 14px',
                borderRadius: '6px',
                border: '1px solid #1a3a2a',
                background: '#0f1f17',
                color: '#4ade80',
                fontSize: '0.825rem',
              }}>
                <CheckCircle size={14} />
                Message sent — I'll get back to you soon.
              </div>
            )}

            {status === 'error' && (
              <div style={{
                marginBottom: '20px',
                padding: '10px 14px',
                borderRadius: '6px',
                border: '1px solid #3a1a1a',
                background: '#1f0f0f',
                color: '#f87171',
                fontSize: '0.825rem',
              }}>
                Something went wrong. Email me directly.
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div style={inputGroupStyle}>
                  <label htmlFor="name" style={labelStyle}>Name</label>
                  <input id="name" name="name" type="text" required
                    value={formData.name} onChange={handleChange}
                    placeholder="Your name" className="form-input" />
                </div>
                <div style={inputGroupStyle}>
                  <label htmlFor="email" style={labelStyle}>Email</label>
                  <input id="email" name="email" type="email" required
                    value={formData.email} onChange={handleChange}
                    placeholder="you@email.com" className="form-input" />
                </div>
              </div>

              <div style={inputGroupStyle}>
                <label htmlFor="subject" style={labelStyle}>Subject</label>
                <input id="subject" name="subject" type="text" required
                  value={formData.subject} onChange={handleChange}
                  placeholder="What's this about?" className="form-input" />
              </div>

              <div style={inputGroupStyle}>
                <label htmlFor="message" style={labelStyle}>Message</label>
                <textarea id="message" name="message" rows="5" required
                  value={formData.message} onChange={handleChange}
                  placeholder="Tell me about your project or role..."
                  className="form-input" style={{ resize: 'none' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '4px' }}>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-primary"
                  style={{ opacity: sending ? 0.6 : 1, cursor: sending ? 'not-allowed' : 'pointer' }}
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin" style={{ width: '13px', height: '13px' }} viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{ opacity: 0.25 }} />
                        <path fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" style={{ opacity: 0.75 }} />
                      </svg>
                      Sending
                    </>
                  ) : (
                    <>
                      <Send size={13} />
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
