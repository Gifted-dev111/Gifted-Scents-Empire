// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],  
//     theme: {
//       extend: {},
//     },
//     plugins: [],
//   }



/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      screens: {
        xs: "480px",
        ss: "620px",
      },
      colors: {
        primaryC: "#ffd333",
        secondaryC: "#00f6ff",
        dimWhite: "rgba(255, 255, 255, 0.7)",
        dimBlue: "rgba(9, 151, 124, 0.1)",
      },
      fontFamily: {
        poppins: ["InterVariable", "poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
