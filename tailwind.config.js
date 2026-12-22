/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#0F1215",
          secondary: "#15191E",
          card: "#1B2026",
          elevated: "#222830",
        },
        brand: {
          accent: "#B2DC24",
          electric: "#C4EB38",
          silver: "#C8CFD8",
        },
        ink: {
          primary: "#F5F7F9",
          secondary: "#9AA3AE",
          muted: "#6E7782",
        },
        line: {
          subtle: "rgba(255,255,255,0.10)",
          strong: "rgba(255,255,255,0.20)",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: [
          "var(--font-chakra-petch)",
          "var(--font-jakarta)",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        luxury: "0 24px 60px -20px rgba(0, 0, 0, 0.85)",
      },
    },
  },
  plugins: [],
};
