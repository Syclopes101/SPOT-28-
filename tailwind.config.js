/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#050705',
        pitch: '#0A0F0B',
        pod: '#101812',
        kush: {
          DEFAULT: '#22C55E',
          lime: '#A3E635',
          bright: '#4ADE80',
          deep: '#14532D',
        },
        tangie: {
          DEFAULT: '#FF6B1A',
          bright: '#FF8C42',
          ember: '#EA580C',
          deep: '#9A3412',
        },
        cream: '#F7FAF7',
        mist: '#9FB3A4',
      },
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
        blobFloat: 'blobFloat 6.5s ease-in-out infinite',
        blobFloatSlow: 'blobFloatSlow 9.5s ease-in-out infinite',
        mascotHover: 'mascotHover 4.8s ease-in-out infinite',
        smokeRise: 'smokeRise 3.2s ease-out infinite',
        emberPulse: 'emberPulse 2.2s ease-in-out infinite',
        popIn: 'popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blobFloat: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(8px, -12px) scale(1.04)' },
          '66%': { transform: 'translate(-6px, 6px) scale(0.97)' },
        },
        blobFloatSlow: {
          '0%, 100%': { transform: 'translate(0px, 0px) rotate(0deg)' },
          '50%': { transform: 'translate(-12px, -16px) rotate(8deg)' },
        },
        mascotHover: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' },
        },
        smokeRise: {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.7)' },
          '35%': { opacity: '0.65', transform: 'translateY(-18px) scale(1.05)' },
          '100%': { opacity: '0', transform: 'translateY(-64px) scale(1.45)' },
        },
        emberPulse: {
          '0%, 100%': { opacity: '0.65', transform: 'scale(0.95)' },
          '50%': { opacity: '1', transform: 'scale(1.18)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.82)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
