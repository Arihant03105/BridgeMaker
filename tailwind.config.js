/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bm: {
          blue: '#0062FF',
          'blue-dark': '#004ECC',
          'blue-light': '#EBF3FF',
          navy: '#0A1E3F',
          green: '#059669',
          purple: '#7C3AED',
          amber: '#D97706',
          bg: '#F8FAFC'
        }
      }
    },
  },
  plugins: [],
}
