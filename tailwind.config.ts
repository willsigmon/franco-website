import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy / slate — primary surface & trust
        navy: {
          50: "#f3f5f8",
          100: "#e4e9ef",
          200: "#c8d3df",
          300: "#9fb1c4",
          400: "#6c87a3",
          500: "#486884",
          600: "#36516a",
          700: "#2a4156",
          800: "#1f3043",
          900: "#15233a",
          950: "#0e1a2b",
        },
        // Warm copper / amber — accent & CTA
        copper: {
          50: "#fdf7ed",
          100: "#fae8cc",
          200: "#f4cd90",
          300: "#edab53",
          400: "#e88e2c",
          500: "#d9711a",
          600: "#bd5512",
          700: "#973f12",
          800: "#7b3315",
          900: "#662b14",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(232,142,44,0.35), 0 8px 24px -8px rgba(232,142,44,0.35)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(1200px 600px at 50% -10%, rgba(232,142,44,0.18), transparent 60%), radial-gradient(800px 500px at 80% 110%, rgba(54,81,106,0.45), transparent 60%)",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
