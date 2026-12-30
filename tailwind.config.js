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
          DEFAULT: '#060907',
          100: '#0C140F',
          200: '#09100B',
        },
        apothecary: {
          DEFAULT: '#125B2B',
          light: '#16803C',
          dark: '#0A3318',
        },
        // Remapped accent token to Vivid Botanical Emerald so zero muddy copper remains
        copper: {
          DEFAULT: '#22C55E',
          light: '#4ADE80',
          dark: '#15803D',
        },
        emerald: {
          DEFAULT: '#22C55E',
          bright: '#4ADE80',
          deep: '#15803D',
        },
        ivory: {
          DEFAULT: '#FFFFFF',
          soft: '#F2F9F4',
          pure: '#FFFFFF',
        },
        hairline: {
          light: 'rgba(74, 222, 128, 0.22)',
          dark: 'rgba(21, 128, 61, 0.2)',
        },
      },
      fontFamily: {
        brand: ['"Oswald"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        mega: '0.38em',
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
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.985)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-soft': 'pulse-soft 2.6s ease-in-out infinite',
        'scale-in': 'scale-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
