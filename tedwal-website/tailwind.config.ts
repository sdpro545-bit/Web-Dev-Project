import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          100: "#E8EAF8",
          700: "#31378F",
          900: "#1B1F5C",
        },
        green: {
          100: "#DDF6E8",
          400: "#3FCB7E",
          500: "#17A058",
          700: "#0E7A42",
        },
        ink: "#0E1030",
        mist: "#F4F6FB",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      borderRadius: {
        card: "28px",
        medium: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
