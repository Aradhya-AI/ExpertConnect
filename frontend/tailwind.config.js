/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8f6",
          100: "#d7f0ea",
          500: "#1c9a87",
          600: "#147b6f",
          700: "#0f625a"
        }
      },
      boxShadow: {
        soft: "0 14px 40px rgba(15, 35, 51, 0.08)"
      }
    }
  },
  plugins: []
};
