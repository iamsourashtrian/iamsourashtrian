import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,md,mdx}",
    "./components/**/*.{ts,tsx,md,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FBFBFA",
        white: "#FFFFFF",
        ink: "#1C1917",
        moss: "#315747",
        clay: "#B76546",
        sand: "#EDEAE2",
        muted: "#827E76",
        line: "#E8E6E0",
      },
      fontFamily: {
        heading: ["Plus Jakarta Sans", "Arial", "sans-serif"],
        sans: ["DM Sans", "Helvetica Neue", "Arial", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [typography],
};

export default config;
