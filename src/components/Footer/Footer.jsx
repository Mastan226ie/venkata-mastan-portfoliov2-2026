import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, Heart, Code2 } from 'lucide-react';

const SOCIALS = [
  { Icon: FaGithub, href: 'https://github.com/Mastan226ie', label: 'GitHub', hoverColor: '#fafafa' },
  { Icon: FaLinkedin, href: 'https://linkedin.com/in/venkatamastan-mudigonda1326', label: 'LinkedIn', hoverColor: '#0A66C2' },
  { Icon: Mail, href: 'mailto:venkatamastan.mudigonda@gmail.com', label: 'Email', hoverColor: '#f97316' },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative border-t bg-[rgba(9,9,11,0.6)] backdrop-blur-xl"
      style={{ borderColor: 'rgba(249,115,22,0.1)' }}
    >
      {/* Top amber glow line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-[400px]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(249,115,22,0.4), rgba(16,185,129,0.3), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-8">
        {/* Top row — brand + nav + socials */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 mb-10">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <Code2 size={16} style={{ color: 'var(--amber)' }} />
              <span className="font-orbitron font-bold text-lg" style={{ color: 'var(--amber)' }}>MASTAN</span>
            </div>
            <span className="text-xs font-mono-custom tracking-widest" style={{ color: '#52525b' }}>
              VENKATA MASTAN MUDIGONDA
            </span>
            <p className="text-xs mt-1 max-w-[200px] text-center md:text-left" style={{ color: '#71717a' }}>
              Building the future,<br />one line of code at a time.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ Icon, href, label, hoverColor }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#71717a',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = hoverColor;
                  e.currentTarget.style.borderColor = hoverColor + '55';
                  e.currentTarget.style.background = hoverColor + '12';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = '#71717a';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-6" style={{ background: 'rgba(249,115,22,0.08)' }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs flex items-center gap-1.5" style={{ color: '#71717a' }}>
            © {new Date().getFullYear()} Crafted with
            <Heart size={11} className="fill-current" style={{ color: '#f97316' }} />
            by Venkata Mastan
          </p>

          <div className="flex items-center gap-8">
            {/* Glowing System Status Indicator */}
            <div className="flex items-center justify-center relative w-6 h-6" title="All Systems Operational">
              <div className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.5)]"></div>
              <div className="absolute w-6 h-6 rounded-full border border-cyan-500/20"></div>
            </div>

            <div className="flex flex-col items-end">
              <p className="text-xs font-mono-custom italic tracking-wide" style={{ color: '#a1a1aa' }}>
                "Simplicity is the ultimate sophistication."
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
