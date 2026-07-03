/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#047857', // From dashboard reference
          orange: '#f97316', // From landing page reference
          light: '#f8fafc',
          peach: '#ffedd5'
        }
      }
    },
  },
  plugins: [],
}