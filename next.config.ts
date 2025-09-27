/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'primary-navy': '#0a192f',
        'primary-charcoal': '#1c1c1c',
        'secondary-teal': '#008080',
        'secondary-mint': '#20c997',
        'secondary-gold': '#ffd700'
      }
    },
  },
  plugins: [],
}