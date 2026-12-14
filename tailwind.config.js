/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Colours are CSS variables so a section can opt into the night palette with .theme-dark
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        surface2: 'rgb(var(--c-surface2) / <alpha-value>)',
        border: 'rgb(var(--c-border) / <alpha-value>)',
        'text-primary': 'rgb(var(--c-text) / <alpha-value>)',
        'text-muted': 'rgb(var(--c-muted) / <alpha-value>)',
        accent: {
          green: 'rgb(var(--c-accent) / <alpha-value>)',
          blue: 'rgb(var(--c-accent2) / <alpha-value>)',
          orange: 'rgb(var(--c-accent3) / <alpha-value>)',
          gray: '#8A9098',
        },
        // Biscayne palette (Dec 2026)
        ink: '#07353d',
        sea: '#006e70',
        mint: '#7aebd7',
        paper: '#fcfdfa',
        flame: '#c53723',   // coral call-to-action
        peach: '#ff906d',
        planned: '#FFAA70',
        // Older names kept so existing classes follow the new palette
        coral: '#006e70',
        bay: '#006e70',
        sun: '#B05C1E',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      backdropBlur: {
        glass: '14px',
      },
    },
  },
  plugins: [],
};
