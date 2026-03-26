/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './stories/**/*.{js,jsx,ts,tsx}',
    './docs/**/*.html',
  ],
  theme: {
    extend: {
      colors: {
        brand:  '#013E39',
        accent: '#D8EC28',
      },
      fontFamily: {
        sans:  ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono:  ['"IBM Plex Mono"', 'monospace'],
        serif: ['"IBM Plex Serif"', 'serif'],
      },
    },
  },
  plugins: [],
};
