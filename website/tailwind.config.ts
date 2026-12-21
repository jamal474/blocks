import type { Config } from 'tailwindcss';

// Paper & Ink tokens, shared with the portfolio (shabbirjamal.com).
// The names are kept from the earlier system so components need no renames.
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#ffffff', soft: '#f5f5f5', deep: '#ececec' },
        ink: { DEFAULT: '#1a1a1a', soft: '#1a1a1a', muted: '#6b6b6b', dim: '#6b6b6b', strong: '#000000' },
        line: { DEFAULT: '#d4d4d4', soft: '#ececec' },
        accent: { DEFAULT: '#b3261e', soft: '#fbefee' }, // pen red
      },
      fontFamily: {
        ui: ['"Inter"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        serif: ['"Literata"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-lg': ['clamp(40px, 6vw, 72px)', { lineHeight: '1.06', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(28px, 3.5vw, 44px)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
      },
      maxWidth: { shell: '1180px', reading: '58ch' },
      padding: {
        gutter: 'clamp(20px, 4vw, 40px)',
        section: 'clamp(80px, 10vw, 128px)',
      },
      boxShadow: { lift: '0 14px 32px rgba(26, 26, 26, 0.10)' },
      keyframes: {
        swing: { from: { transform: 'rotate(-16deg)' }, to: { transform: 'rotate(16deg)' } },
        sway: { from: { transform: 'rotate(-1.2deg)' }, to: { transform: 'rotate(1.2deg)' } },
      },
      animation: {
        swing: 'swing 2.6s ease-in-out infinite alternate',
        sway: 'sway 5.2s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};

export default config;
