/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FDF4F1",
        blush: {
          DEFAULT: "#F9DAD6",
          light: "#FCEAE7",
        },
        salmon: {
          DEFAULT: "#F2A79C",
          dark: "#ED8C7E",
        },
        ink: {
          DEFAULT: "#1C1512",
          soft: "#6B5753",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        xl2: "1.75rem",
      },
    },
  },
  plugins: [],
};
