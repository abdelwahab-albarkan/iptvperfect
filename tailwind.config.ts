import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "var(--bg-base)",
          900: "var(--bg-subtle)",
          800: "var(--surface-card)",
          700: "var(--surface-elevated)",
          600: "var(--surface-hover)",
        },
        electric: {
          400: "var(--accent-mint)",
          500: "var(--accent-emerald)",
          600: "var(--accent-emerald)",
          700: "var(--accent-emerald-hover)",
        },
        cyanbeam: {
          300: "var(--accent-mint)",
          400: "var(--accent-mint)",
          500: "var(--accent-emerald)",
          600: "var(--accent-emerald-hover)",
        },
        success: {
          500: "#10B981",
          600: "#059669",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 12px 30px -12px rgba(16, 185, 129, 0.38)",
        blueglow: "0 16px 40px -16px rgba(16, 185, 129, 0.28)",
        card: "var(--shadow-card)",
      },
    },
  },
  plugins: [],
};

export default config;
