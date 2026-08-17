import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Cairo", "Segoe UI", "Tahoma", "Arial", "sans-serif"] },
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        primary: "rgb(var(--primary) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
      },
      boxShadow: { card: "0 10px 30px rgba(15, 23, 42, .07)" },
    },
  },
  plugins: [],
};

export default config;
