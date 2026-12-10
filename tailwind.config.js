/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        paper: '#FFFFFF',
        bone: '#F3ECE1',
        stone: '#E8DDCC',
        line: '#E6DED2',
        mute: '#6F6860',
        sand: '#EFE3D0',
        shell: '#FAF6F0',
        sea: '#1E5F5B',
        deep: '#123B39',
        lagoon: '#7FB5B0',
        sunset: '#C4553A',
        amber: '#E2A23B',
      },
      fontFamily: {
        sans: ['Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['"Inter Tight"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        caps: '0.16em',
        wide2: '0.28em',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
