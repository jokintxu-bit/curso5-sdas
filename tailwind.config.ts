import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-display)', 'ui-rounded', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        parchment: {
          50: '#FFFDF7',
          100: '#FDF8EC',
          200: '#F8EDD3',
          300: '#EFD9AB',
        },
        expedition: {
          ink: '#1E293B',
          forest: '#166534',
          terracotta: '#C2410C',
          compass: '#D97706',
          ocean: '#0369A1',
        },
      },
      boxShadow: {
        card: '0 6px 24px -6px rgba(30, 41, 59, 0.08), 0 2px 8px -2px rgba(30, 41, 59, 0.04)',
        journal: '0 12px 32px -8px rgba(180, 83, 9, 0.14), 0 2px 6px rgba(30, 41, 59, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
