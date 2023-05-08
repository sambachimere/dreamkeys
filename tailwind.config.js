/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./layouts/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBlueDK: "#1C2E41",
        orangeDK: "#D96051",
        greenDK: "#00b28e",
        grayDK: "#BCBCBC",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
