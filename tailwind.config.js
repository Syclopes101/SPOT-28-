/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#070A08',
        charcoal: '#0E1410',
        dank: {
          DEFAULT: '#1F6E37',
          vivid: '#22C55E',
          mint: '#4ADE80',
          deep: '#113D1F',
        },
        ivory: '#F8FAF8',
        slate: '#A3B3A7',
      },
      fontFamily: {
        display: ['"Oswald"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        floatSubtle: 'floatSubtle 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSubtle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
