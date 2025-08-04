/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [ "./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
       fontFamily: {
        dm: ["'DM Sans'", 'sans-serif'],
        ks: ["'Kaushan Script'", 'cursive'],
      },
    },
  },
  plugins: [],
}

