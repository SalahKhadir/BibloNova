/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-deep-red': '#660810',
        'brand-dark-red': '#270707',
        'brand-stone': '#f1ebeb',
        'brand-grey-orange': '#d6c0b1',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'serif'],
      }
    },
  },
  plugins: [],
}
