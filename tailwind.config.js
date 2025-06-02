/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./src/app/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 'booking-blue': '#003580',
        // 'booking-button': '#0071c2',
        // 'booking-button-hover': '#005a9c',
        // 'booking-promo': '#005ea2',
        "booking-blue": "#4CAF50",
        "booking-button": "#4CAF50",
        "booking-button-hover": "#108140",
        "booking-promo": "#4CAF50",
      },
    },
  },
  plugins: [],
};
