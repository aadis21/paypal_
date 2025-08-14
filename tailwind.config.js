/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paypal-blue': '#0070ba',
        'paypal-dark-blue': '#003087',
        'paypal-yellow': '#ffc439',
        'paypal-light-blue': '#009cde',
      },
      fontFamily: {
        'paypal': ['PayPalSansSmall', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}