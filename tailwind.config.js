/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        digital: ["Bitcount Grid Double", "system-ui"],
        cursive: ["Lobster Two", "sans-serif"],
      },
    },
  },
  plugins: [],
};
