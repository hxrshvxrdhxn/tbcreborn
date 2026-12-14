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
        royal: {
          DEFAULT: "#167A4E",
          mid: "#1F8A5B",
          light: "#E6F4EC",
        },
        gold: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          bright: "rgb(var(--accent-bright) / <alpha-value>)",
          light: "#E6F4EC",
        },
        forest: "#13563A",
        tbc: {
          emerald: {
            DEFAULT: "#1A5C3A",
            mid: "#247A4E",
            light: "#E8F5EE",
          },
        },
        ink: "#0B1A12",
        ivory: "#F5F6F5",
        "mid-grey": "#5B6B61",
        "light-grey": "#E3EEE7",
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
        sm: "4px",
        DEFAULT: "8px",
        lg: "12px",
      },
      boxShadow: {
        card: "none",
        "card-hover": "0 8px 24px rgba(11,26,18,0.06)",
      },
      transitionTimingFunction: {
        tbc: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
