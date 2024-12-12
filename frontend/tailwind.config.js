/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {},
      boxShadow: {
        md: "0px 2px 4px -2px #0A0D120F",
        md2: "0px 4px 8px -2px #0A0D121A",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
