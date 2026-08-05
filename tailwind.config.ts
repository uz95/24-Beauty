import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "var(--color-primary-blue)",
          dark: "var(--color-dark-blue)",
          navy: "var(--color-navy)",
          navy2: "var(--color-navy-2)",
          soft: "var(--color-soft-blue)",
          text: "var(--color-main-text)",
          muted: "var(--color-secondary-text)",
          border: "var(--color-light-border)",
          gold: "var(--color-accent-gold)",
        },
      },
      borderRadius: {
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        soft: "var(--shadow-soft)",
        glow: "var(--shadow-glow)",
      },
      maxWidth: {
        container: "var(--container-width)",
      },
    },
  },
  plugins: [],
};

export default config;
