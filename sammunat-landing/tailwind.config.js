/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          // Adding Sammunat's brand colors
          primary: "#1d4ed8", // blue-700
        }
      },
    },
    plugins: [],
  }