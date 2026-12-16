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
        ink: "var(--ink)",
        mute: "var(--mute)",
        polish: "var(--polish)",
        "polish-dark": "var(--polish-dark)",
        blush: "var(--blush)",
        powder: "var(--powder)",
        brass: "var(--brass)",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Optima", "Candara", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        photo: "10px",
        panel: "18px",
      },
      transitionTimingFunction: {
        wipe: "cubic-bezier(0.7, 0, 0.15, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
