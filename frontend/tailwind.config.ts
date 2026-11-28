import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf8e9',
          100: '#f9edc2',
          200: '#f3db8a',
          300: '#ecc551',
          400: '#e5b32a',
          500: '#d4a017',
          600: '#b3860f',
          700: '#8c690e',
          800: '#6b4f0d',
          900: '#4a370a',
        },
        charcoal: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#b3b3b3',
          300: '#808080',
          400: '#4d4d4d',
          500: '#2b2b2b',
          600: '#1f1f1f',
          700: '#171717',
          800: '#0f0f0f',
          900: '#000000',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
