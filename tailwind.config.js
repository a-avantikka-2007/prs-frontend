/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        panel: "#0d1728",
        line: "#1f2f46",
        neon: "#33f7c9",
        signal: "#4ea1ff",
        warning: "#f5b84b",
        danger: "#ff5f6d"
      },
      boxShadow: {
        glow: "0 0 32px rgba(51, 247, 201, 0.14)"
      }
    }
  },
  plugins: []
};
