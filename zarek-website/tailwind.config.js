/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // 2027 redesign (Subframe theme)
        display: ['Oswald', 'Arial Narrow', 'sans-serif'],
        body: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        label: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['120px', { lineHeight: '110px', fontWeight: '600' }],
        heading: ['40px', { lineHeight: '48px', fontWeight: '500' }],
        body: ['16px', { lineHeight: '24px', fontWeight: '400' }],
        label: ['12px', { lineHeight: '16px', fontWeight: '400' }],
      },
      colors: {
        // 2027 redesign (Subframe theme)
        ground: '#e9e7e2',
        ink: '#111111',
        amber: '#ff8a1f',
        muted: '#a8a5a0',
        soft: '#c9c6bf',
        line: '#3a3a3a',
        'ink-hover': '#1c1c1c',
      },
    },
  },
  plugins: [],
}
