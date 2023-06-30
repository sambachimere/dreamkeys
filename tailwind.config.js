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
        lightGrayDK: "#E5E7EB",
      },
      boxShadow: {
        shadowDK: "0 5px 15px 0px rgba(87, 131, 123, 0.2)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
