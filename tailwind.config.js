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
          DEFAULT: "#080B12",
          secondary: "#0E1420",
          card: "#131C29",
          elevated: "#182334",
        },
        brand: {
          accent: "#3285FF",
          electric: "#55B6FF",
          silver: "#C8D0DC",
        },
        ink: {
          primary: "#F5F7FA",
          secondary: "#929EAE",
          muted: "#6B7788",
        },
        line: {
          subtle: "rgba(255,255,255,0.09)",
          strong: "rgba(255,255,255,0.18)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow-condensed)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 24px 60px -20px rgba(0, 0, 0, 0.8)",
        "blue-subtle": "0 0 40px -12px rgba(50, 133, 255, 0.3)",
      },
      backgroundImage: {
        "radial-spotlight":
          "radial-gradient(640px circle at 50% 0%, rgba(50, 133, 255, 0.14), transparent 70%)",
        "silver-text":
          "linear-gradient(135deg, #F5F7FA 0%, #C8D0DC 55%, #929EAE 100%)",
      },
    },
  },
  plugins: [],
};
