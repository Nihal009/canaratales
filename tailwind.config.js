/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0077B6",
      },
      fontFamily: {
        // We will set this up in layout.js
        sans: ["var(--font-poppins)"],
      },
    },
  },
  plugins: [],
};