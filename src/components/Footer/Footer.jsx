import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, Code2, Coffee } from 'lucide-react';

const navItems = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact' },
];

const socials = [
  { Icon: FaGithub,  href: 'https://github.com/Mastan226ie',                         label: 'GitHub',   color: 'var(--accent)' },
  { Icon: FaLinkedin,href: 'https://linkedin.com/in/venkatamastan-mudigonda1326',     label: 'LinkedIn', color: 'var(--accent)' },
  { Icon: Mail,       href: 'mailto:venkatamastan.mudigonda@gmail.com',               label: 'Email',    color: 'var(--accent)' },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border)]">
      <div
        className="backdrop-blur-xl"
        style={{ background: 'var(--dark)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-8 flex flex-col items-center gap-10">

          {/* Brand */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-bold text-xl tracking-wide font-mono-custom"
              style={{ color: '#fafafa' }}>
              mastan<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
          </div>

          {/* Highlighted Quote Block */}
          <div 
            className="flex flex-col items-center text-center max-w-xl px-8 py-5 rounded-2xl relative overflow-hidden"
            style={{
              background: 'rgba(184, 151, 109, 0.02)',
              border: '1px solid rgba(184, 151, 109, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.02)',
            }}
          >
            {/* Background glowing dot */}
            <div 
              className="absolute rounded-full filter blur-xl opacity-30"
              style={{
                width: '80px',
                height: '80px',
                background: 'var(--accent)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
              }}
            />
            
            <blockquote className="text-sm md:text-base font-medium relative z-10 font-mono-custom tracking-wide mb-2 grad">
              "Simplicity is the ultimate sophistication."
            </blockquote>
            <span className="text-[10px] tracking-widest font-mono-custom relative z-10 font-bold" style={{ color: '#a1a1aa' }}>
              — LEONARDO DA VINCI
            </span>
          </div>

          {/* ── Nav links row ── */}
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollTo(item.href.replace('#', '')); }}
                className="text-sm font-medium tracking-wide transition-all duration-200"
                style={{ color: '#71717a', textDecoration: 'none' }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--accent)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#71717a';
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full h-px" style={{ background: 'rgba(255, 255, 255, 0.05)' }} />

          {/* Bottom row — copyright + socials */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4">
            <p className="text-xs text-center sm:text-left leading-relaxed" style={{ color: '#52525b' }}>
              © {new Date().getFullYear()} • Coded in Espresso{' '}
              <Coffee size={11} className="inline-block align-middle mx-0.5" style={{ color: 'var(--accent)', display: 'inline' }} />{' '}
              & Styled in Sandstone by Venkata Mastan Mudigonda
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {socials.map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border)',
                    color: 'var(--slate)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = color;
                    e.currentTarget.style.borderColor = 'var(--accent)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--slate)';
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
}
