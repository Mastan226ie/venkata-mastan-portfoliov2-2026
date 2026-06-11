import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail } from 'lucide-react';

const NAV = [
  { label: 'Home',     id: 'home'     },
  { label: 'About',    id: 'about'    },
  { label: 'Projects', id: 'projects' },
  { label: 'Services', id: 'services' },
  { label: 'Contact',  id: 'contact'  },
];

const SOCIALS = [
  { Icon: FaGithub,   href: 'https://github.com/Mastan226ie',                     label: 'GitHub'   },
  { Icon: FaLinkedin, href: 'https://linkedin.com/in/venkatamastan-mudigonda1326', label: 'LinkedIn' },
  { Icon: Mail,       href: 'mailto:venkatamastan.mudigonda@gmail.com',            label: 'Email'    },
];

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="py-10"
      style={{ borderTop: '1px solid #1a1a1a' }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <span className="font-semibold text-sm" style={{ color: '#3f3f46' }}>
            mastan<span style={{ color: 'var(--amber)' }}>.</span>
          </span>

          {/* Nav */}
          <nav className="flex gap-5">
            {NAV.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-xs transition-colors"
                style={{ color: '#3f3f46', background: 'none', border: 'none' }}
                onMouseEnter={e => e.target.style.color = '#71717a'}
                onMouseLeave={e => e.target.style.color = '#3f3f46'}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                style={{ color: '#3f3f46' }}
                onMouseEnter={e => e.currentTarget.style.color = '#71717a'}
                onMouseLeave={e => e.currentTarget.style.color = '#3f3f46'}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 flex items-center justify-between" style={{ borderTop: '1px solid #1a1a1a' }}>
          <p className="text-xs" style={{ color: '#2a2a2a' }}>
            © {new Date().getFullYear()} Venkata Mastan Mudigonda
          </p>
          <p className="text-xs font-mono-custom" style={{ color: '#2a2a2a' }}>
            React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
