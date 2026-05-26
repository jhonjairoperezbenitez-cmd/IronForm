import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        accent: '#c8ff00',
        'accent-dark': '#a8d900',
      },
      fontFamily: {
        bebas: ['var(--font-bebas)', 'cursive'],
        sans:  ['var(--font-dm-sans)', 'sans-serif'],
        mono:  ['var(--font-dm-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config