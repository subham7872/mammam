/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        crimson: '#8B0000',
        rose: '#FF69B4',
        blush: '#FFB6C1',
        gold: '#FFD700',
        ivory: '#FFF8F0',
        navy: '#0D0D2B',
      },
      fontFamily: {
        dancing: ['"Dancing Script"', 'cursive'],
        playfair: ['"Playfair Display"', 'serif'],
        editorial: ['"EB Garamond"', 'serif'],
      },
    },
  },
  plugins: [],
};
