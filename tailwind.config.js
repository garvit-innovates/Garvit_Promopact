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
          DEFAULT: "#07090D",
          secondary: "#0D131D",
          card: "#141D29",
          elevated: "#1A2635",
        },
        brand: {
          accent: "#398BFF",
          electric: "#7DB9FF",
          silver: "#C6CFDA",
        },
        ink: {
          primary: "#F5F7FA",
          secondary: "#A0AAB8",
          muted: "#6E7B8D",
        },
        line: {
          subtle: "rgba(198,207,218,0.10)",
          strong: "rgba(198,207,218,0.18)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: [
          "var(--font-jakarta)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        luxury: "0 24px 64px -24px rgba(0, 0, 0, 0.85)",
        "blue-hairline": "0 0 0 1px rgba(57, 139, 255, 0.28)",
      },
    },
  },
  plugins: [],
};
