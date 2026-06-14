import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["DM Serif Display", "serif"],
        sans: ["DM Sans", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      colors: {
        sage: {
          50:  "#F0F5F2",
          100: "#D6E8DF",
          200: "#AECFBF",
          400: "#7C9E8F",
          600: "#4E7A68",
          800: "#2C4D40",
        },
        blush: {
          50:  "#FBF5F1",
          100: "#F5E8DF",
          200: "#EDD0BE",
          400: "#D4A88A",
        },
        slate: {
          50:  "#F8F9FA",
          100: "#EFF1F3",
          200: "#D1D9E0",
          400: "#8896A0",
          600: "#4A5568",
          800: "#2D3748",
          900: "#1A202C",
        },
      },
    },
  },
  plugins: [],
};
export default config;
