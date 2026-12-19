/** @type {import('tailwindcss').Config} */

// Colours used by the project demos come from CSS variables (see globals.css),
// written as "R G B" so Tailwind's opacity modifiers work.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: '#f0ede8',
        coal: '#111111',
        card: '#1a1a1a',
        brass: '#c9a96e',
        bead: '#8B5E3C',
        live: '#4ade80',
        // theme colours: change with light / dark mode (see globals.css)
        canvas: v('canvas'),
        fg: v('fg'),
        surface: v('surface'),
        muted: v('muted'),
        subtle: v('subtle'),
        accent: v('accent'),
        success: v('success'),
        danger: v('danger'),
        // fixed colours used inside the project demos
        paper: v('paper'),
        sheet: v('sheet'),
        ink: v('ink'),
        graphite: v('graphite'),
        rule: v('rule'),
        flood: v('flood'),
        signal: v('signal'),
        ok: v('ok'),
        'on-accent': v('on-accent'),
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
        display: ['var(--font-geist)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '1200px' },
    },
  },
  plugins: [],
};

export default config;
