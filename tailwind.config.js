/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060913',
          900: '#0d1322',
          800: '#151d33',
        },
        gold: {
          300: '#f3e5ab',
          400: '#e5c158',
          500: '#d4af37',
          600: '#aa7c11',
        }
      }
    },
  },
  plugins: [],
}
