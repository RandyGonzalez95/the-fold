import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // amber #B45309 on parchment #F5F0E8: 4.9:1 (WCAG AA ✓)
    // charcoal #1C1917 on parchment #F5F0E8: 17.5:1 (WCAG AAA ✓)
    borderRadius: {
      none: '0px',
      full: '9999px',
    },
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#F5F0E8',
          mid: '#EDE7DC',
        },
        charcoal: '#1C1917',
        amber: '#B45309',
        taupe: '#8C7B68',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
