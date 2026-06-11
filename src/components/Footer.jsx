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
    <footer style={{ borderTop: '1px solid #2a2a2a', background: '#111', padding: '32px 0 24px' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Top row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          marginBottom: '24px',
        }}>

          {/* Brand */}
          <button onClick={() => scrollTo('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <span style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#d4d4d8' }}>
              mastan<span style={{ color: 'var(--amber)' }}>.</span>
            </span>
          </button>

          {/* Nav links */}
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {NAV.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  fontSize: '0.8rem',
                  color: '#6b6b6b',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.15s ease',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={e => { e.target.style.color = '#d4d4d8'; e.target.style.background = '#1c1c1c'; }}
                onMouseLeave={e => { e.target.style.color = '#6b6b6b'; e.target.style.background = 'none'; }}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Social icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                style={{
                  color: '#5a5a5a',
                  transition: 'color 0.15s ease',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#d4d4d8'}
                onMouseLeave={e => e.currentTarget.style.color = '#5a5a5a'}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid #1e1e1e', paddingTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <p style={{ fontSize: '0.73rem', color: '#404040', margin: 0 }}>
            © {new Date().getFullYear()} Venkata Mastan Mudigonda. All rights reserved.
          </p>

          <p style={{ fontSize: '0.73rem', color: '#404040', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
            Made with&nbsp;
            <span style={{ fontSize: '0.85rem' }}>❤️</span>
            &nbsp;and&nbsp;
            <span style={{ fontSize: '0.85rem' }}>☕</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
