/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef7ed",
          100: "#d6ebd5",
          200: "#aed7ac",
          300: "#7bbb78",
          400: "#4f9a4c",
          500: "#2f7d2c",
          600: "#226220",
          700: "#1d4e1c",
          800: "#193e18",
          900: "#153214",
        },
        accent: {
          50: "#fff8eb",
          100: "#ffeac7",
          200: "#ffd28a",
          300: "#ffb44d",
          400: "#ff9824",
          500: "#f97a0b",
          600: "#db5a06",
          700: "#b63e09",
          800: "#92300f",
          900: "#782910",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
