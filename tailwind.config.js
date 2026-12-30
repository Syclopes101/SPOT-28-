/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        editorial: '1320px',
      },
      colors: {
        obsidian: {
          DEFAULT: '#0B0D0C',
          100: '#121614',
          200: '#0E1210',
        },
        apothecary: {
          DEFAULT: '#143625',
          light: '#1E4D35',
          dark: '#0E2819',
        },
        copper: {
          DEFAULT: '#C86D3B',
          light: '#DB8A57',
          dark: '#A9552A',
        },
        ivory: {
          DEFAULT: '#F5F3EE',
          soft: '#EDEAE2',
          pure: '#FFFFFF',
        },
        hairline: {
          light: 'rgba(245, 243, 238, 0.14)',
          dark: 'rgba(11, 13, 12, 0.12)',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        mega: '0.42em',
      },
      borderRadius: {
        minimal: '2px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.985)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-soft': 'pulse-soft 3.2s ease-in-out infinite',
        'scale-in': 'scale-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
