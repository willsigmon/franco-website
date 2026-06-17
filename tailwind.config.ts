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
        // Deep restoration navy — serious, capable, calm under pressure.
        // Slight cool tint with a touch of slate; never pure navy.
        navy: {
          50: "#f1f4f8",
          100: "#e0e7ef",
          200: "#c2cedd",
          300: "#94aac1",
          400: "#64849f",
          500: "#436681",
          600: "#335269",
          700: "#284154",
          800: "#1d3041",
          900: "#132334",
          925: "#0f1c2c",
          950: "#0a1622",
          975: "#060f1a",
        },
        // Warm copper / amber — heat, energy, urgent but human.
        copper: {
          50: "#fdf6ec",
          100: "#fae5c8",
          200: "#f3c988",
          300: "#eda54d",
          400: "#e58624",
          500: "#cc6913",
          600: "#ad510f",
          700: "#893d10",
          800: "#6f3112",
          900: "#5c2a13",
        },
        // Emergency red — used sparingly for true emergency CTAs only.
        ember: {
          200: "#ffb3a6",
          300: "#ff8c7c",
          400: "#ff6a5a",
          500: "#f23b22",
          600: "#c92a17",
          700: "#9e2010",
        },
        // Warm paper — for off-dark accent surfaces, not main bg.
        paper: {
          50: "#faf7f1",
          100: "#f3eee3",
          200: "#e7dcc7",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          "var(--font-display)",
          "var(--font-sans)",
          "Arial Narrow",
          "sans-serif",
        ],
      },
      letterSpacing: {
        ultra: "0.18em",
        mega: "0.32em",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(229,134,36,0.4), 0 12px 36px -10px rgba(229,134,36,0.45)",
        "inner-line": "inset 0 1px 0 0 rgba(255,255,255,0.04)",
        plate: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 -1px 0 0 rgba(0,0,0,0.4), 0 24px 60px -24px rgba(0,0,0,0.7)",
      },
      backgroundImage: {
        "grid-blueprint":
          "linear-gradient(to right, rgba(148,170,193,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,170,193,0.06) 1px, transparent 1px)",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.7" },
          "70%": { transform: "scale(2.1)", opacity: "0" },
          "100%": { transform: "scale(2.1)", opacity: "0" },
        },
        "scroll-up": {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scroll-up": "scroll-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
