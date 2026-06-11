# Venkata Mastan Mudigonda — Portfolio v2

> Personal portfolio built with React + Vite. Clean, minimal dark-mode design with an amber accent. Covers projects, experience, skills, and a working contact form.

**Live:** [mastan-portfolio-v2.vercel.app](https://mastan-portfolio-v2.vercel.app) &nbsp;·&nbsp; **Author:** [Venkata Mastan Mudigonda](https://github.com/Mastan226ie)

---

## Preview

| Section | Description |
|---|---|
| **Hero** | Name, animated typewriter role, avatar, quick-stats |
| **About** | Bio, education timeline, internship experience |
| **Projects** | 6 real GitHub projects with category filter |
| **What I Build** | 3 core capability cards — Backend, ML, Database |
| **Contact** | Working contact form via Web3Forms |
| **Footer** | Brand, nav, socials, "Made with ❤️ and ☕" |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 + Vanilla CSS |
| Animation | Framer Motion |
| Icons | Lucide React + React Icons |
| Form | Web3Forms API |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed top navbar with active-section tracking
│   ├── Hero.jsx            # Landing section with typewriter + avatar
│   ├── About.jsx           # Bio, education, experience, tech stack
│   ├── Projects.jsx        # Filterable project cards (GitHub + Demo links)
│   ├── Services.jsx        # Capabilities / what I build
│   ├── Contact.jsx         # Contact form (Web3Forms) + social links
│   ├── Footer.jsx          # Footer with brand, nav, socials
│   └── ScrollToTop.jsx     # Floating scroll-to-top button
├── index.css               # Global design tokens + component classes
├── App.jsx                 # Root layout + section assembly
└── main.jsx                # React entry point
public/
├── avatar-anime.png        # Anime-style avatar used in Hero
└── favicon.svg             # Custom dark-mode favicon (m + amber dot)
```

---

## Getting Started

### Prerequisites
- Node.js `>= 18`
- npm `>= 9`

### Install & Run

```bash
# Clone
git clone https://github.com/Mastan226ie/mastan-portfolio2026.git
cd mastan-portfolio2026

# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

### Build for Production

```bash
npm run build       # Outputs to /dist
npm run preview     # Preview the production build locally
```

### Lint

```bash
npm run lint
```

---

## Contact Form Setup

The contact form uses [Web3Forms](https://web3forms.com). The access key is already set in `Contact.jsx`. To use your own:

1. Get a free key at [web3forms.com](https://web3forms.com)
2. Replace `access_key` in `src/components/Contact.jsx`

---

## Design System

| Token | Value | Usage |
|---|---|---|
| `--amber` | `#f97316` | Primary accent, CTAs, dots |
| `--dark` | `#0d0d0d` | Page background |
| `--card-bg` | `#141414` | Card / panel background |
| `--border` | `#252525` | Card borders |
| `--emerald` | `#10b981` | "Available" indicator |
| Body font | Inter | All text |
| Mono font | JetBrains Mono | Code tags, dates |

---

## License

MIT — feel free to fork and use as a template. A credit link is appreciated but not required.

---

<div align="center">
  Made with ❤️ and ☕ by <a href="https://github.com/Mastan226ie">Venkata Mastan Mudigonda</a>
</div>
