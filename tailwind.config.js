/** @type {import('tailwindcss').Config} */

// Colours come from CSS variables (see index.css) so one class works in both
// the light and the dark theme. Values are "R G B" so opacity modifiers work.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: v('paper'),
        sheet: v('sheet'),
        ink: v('ink'),
        graphite: v('graphite'),
        rule: v('rule'),
        flood: v('flood'),
        signal: v('signal'),
        ok: v('ok'),
        'on-accent': v('on-accent'),
        night: v('night'),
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
