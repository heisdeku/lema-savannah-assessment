/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        Inter: ["Inter", "sans-serif"],
      },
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
      keyframes: {
        "lds-ellipsis1": {
          "0%": { transform: "scale(0)" },
          "100%": { transform: "scale(1)" },
        },
        "lds-ellipsis2": {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(24px, 0)" },
        },
        "lds-ellipsis3": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(0)" },
        },
      },
      animation: {
        "lds-ellipsis1": "lds-ellipsis1 0.6s infinite",
        "lds-ellipsis2": "lds-ellipsis2 0.6s infinite",
        "lds-ellipsis3": "lds-ellipsis3 0.6s infinite",
      },
      transitionTimingFunction: { "loader-cubic": "cubic-bezier(0, 1, 1, 0)" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
