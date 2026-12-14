import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette from the TBC Brain reel: warm paper, near-black ink, the TBC green from the logo and business cards.
        royal: {
          DEFAULT: "#13563A",
          mid: "#13563A",
          light: "#DCEBE3",
        },
        gold: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          bright: "rgb(var(--accent-bright) / <alpha-value>)",
          light: "#DCEBE3",
        },
        brand: { DEFAULT: "#13563A", text: "#13563A", ondark: "#8FD3AE" },
        paper: { DEFAULT: "#EDEBE6", deep: "#E3E0D9", light: "#F6F5F1" },
        forest: "#0B0B0C",
        tbc: {
          emerald: {
            DEFAULT: "#13563A",
            mid: "#13563A",
            light: "#DCEBE3",
          },
        },
        ink: "#0B0B0C",
        ivory: "#E3E0D9",
        "mid-grey": "#64625E",
        "light-grey": "#D3D0C9",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Arial", "sans-serif"],
        display: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Arial", "sans-serif"],
      },
      fontSize: {
        "display": ["60px", { lineHeight: "1.05", letterSpacing: "-1.2px" }],
        "h1": ["48px", { lineHeight: "1.15", letterSpacing: "-0.5px" }],
        "h2": ["32px", { lineHeight: "1.2" }],
        "h3": ["24px", { lineHeight: "1.3" }],
        "body-lg": ["19px", { lineHeight: "1.65" }],
        "body": ["16px", { lineHeight: "1.6" }],
        "caption": ["13px", { lineHeight: "1.5" }],
        "btn": ["15px", { letterSpacing: "0.3px" }],
        "label": ["12px", { letterSpacing: "2px" }],
      },
      maxWidth: {
        container: "1280px",
        "container-wide": "1440px",
        text: "760px",
      },
      spacing: {
        "s1": "4px",
        "s2": "8px",
        "s3": "16px",
        "s4": "24px",
        "s5": "40px",
        "s6": "72px",
        "s7": "120px",
        "s8": "144px",
      },
      borderRadius: {
        // Poster edges: near-square corners everywhere except true circles.
        sm: "2px",
        DEFAULT: "2px",
        md: "3px",
        lg: "4px",
        xl: "4px",
        "2xl": "6px",
        "3xl": "8px",
      },
      boxShadow: {
        card: "none",
        "card-hover": "none",
      },
      transitionTimingFunction: {
        tbc: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
