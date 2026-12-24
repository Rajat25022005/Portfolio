/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        fg2: 'var(--fg2)',
        accent: 'var(--accent)',
        border: 'var(--border)',
        borderSubtle: 'var(--border-subtle)',
        cardBg: 'var(--card-bg)',
        inputBg: 'var(--input-bg)',
      },
      fontFamily: {
        display: ['Geist', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Geist', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
