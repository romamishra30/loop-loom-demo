/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FFF9F7',
        surface: '#FFFFFF',
        primary: '#E7C6D7',
        secondary: '#D8C8F0',
        accent: '#F2B5A7',
        sage: '#BFD8C0',
        warmBeige: '#F3E9DD',
        text: '#4A4A4A',
        dark: '#2E2E2E',
        border: '#E7C6D7'
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
