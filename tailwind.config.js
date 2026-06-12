/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f0ff',
          dark: '#030712',
          dark2: '#0a0f1e',
          card: 'rgba(13, 21, 38, 0.75)',
          purple: '#a855f7',
          pink: '#ec4899',
        }
      },
      fontFamily: {
        sans: ['"Outfit"', 'system-ui', 'sans-serif'],
        orbitron: ['Orbitron', 'monospace'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'spin-reverse': 'spin-reverse 15s linear infinite',
        'shimmer': 'shimmer 2s infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'gradient': 'gradient-shift 5s ease infinite',
        'radar-ping': 'radar-ping 2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
