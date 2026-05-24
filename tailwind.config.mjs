/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        cream: '#FFFDF5',
        gold: {
          50: '#FFF9E6',
          100: '#FFF0C2',
          200: '#FFE499',
          300: '#FFD966',
          400: '#F5C842',
          500: '#D4A853',
          600: '#B8860B',
          700: '#8B6914',
          800: '#6B4F12',
          900: '#4D3910',
        },
      },
    },
  },
  plugins: [],
};
