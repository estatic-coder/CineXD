/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark:      '#06060e',
        card:      '#0d0d1a',
        lightDark: '#141424',
        primary:   '#ff2d78',
        secondary: '#00f5ff',
        yellow:    '#ffe600',
        green:     '#39ff14',
      },
      fontFamily: {
        retro: ['"VT323"', 'monospace'],
        sans:  ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        'neon':      '0 0 8px #ff2d78, 0 0 20px rgba(255,45,120,0.4)',
        'neon-cyan': '0 0 8px #00f5ff, 0 0 20px rgba(0,245,255,0.4)',
        'neon-y':    '0 0 8px #ffe600, 0 0 20px rgba(255,230,0,0.4)',
      },
      animation: {
        'flicker': 'neon-flicker 4s infinite alternate',
        'grid-drift': 'grid-drift 20s linear infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
      },
    },
  },
  plugins: [],
};
