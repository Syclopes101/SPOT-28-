/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        charcoal: '#121713',
        dank: {
          DEFAULT: '#24552A',   // Exact logo leaf pine green
          sage: '#66966E',      // Exact logo botanical sage
          vivid: '#357A3E',     // Rich interactive dank green
          mint: '#7CC486',      // Luminous sage-emerald highlight
          mist: '#EDF4EE',      // Soft botanical sage-tinted white
          deep: '#18391C',      // Deep forest club surface
        },
        ivory: '#FDFDFD',
        slate: '#8FA392',
      },
      fontFamily: {
        display: ['"Oswald"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        floatSubtle: 'floatSubtle 5s ease-in-out infinite',
        pulseSoft: 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSubtle: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
      },
    },
  },
  plugins: [],
};
