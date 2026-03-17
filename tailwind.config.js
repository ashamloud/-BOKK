/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}", "./js/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: "#2E3A59",
        accent: "#7EB89A",
        textMain: "#1A1A2E",
        bgWhite: "#FFFFFF",
        footerBg: "#1A2438",
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
