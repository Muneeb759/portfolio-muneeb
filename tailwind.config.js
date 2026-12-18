/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3EFE6',
        sheet: '#FBF9F4',
        ink: '#16140F',
        graphite: '#5C584F',
        rule: '#DCD5C6',
        flood: '#2340D9',
        signal: '#E2541B',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '1180px',
      },
    },
  },
  plugins: [],
};
