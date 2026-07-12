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
        background: "#0A0A14",
        foreground: "#FAFAFA",
        brand: {
          bg: "#0A0A14",
          violet: "#7C3AED",
          cyan: "#06B6D4",
          lime: "#BFFF3C",
          text: {
            head: "#FAFAFA",
            body: "#A1A1B5",
          }
        }
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "var(--font-noto-devanagari)", "sans-serif"],
        sans: ["var(--font-inter)", "var(--font-noto-devanagari)", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(to right, #7C3AED, #06B6D4)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.01))",
      },
      boxShadow: {
        "glow-violet": "0 0 20px 2px rgba(124, 58, 237, 0.25)",
        "glow-cyan": "0 0 20px 2px rgba(6, 182, 212, 0.25)",
        "glow-lime": "0 0 20px 2px rgba(191, 255, 60, 0.3)",
      },
      animation: {
        "pulse-glow": "pulseGlow 2s infinite ease-in-out",
        "shimmer": "shimmer 3s infinite linear",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 15px 2px rgba(124, 58, 237, 0.35), 0 0 30px 4px rgba(6, 182, 212, 0.2)" },
          "50%": { boxShadow: "0 0 25px 6px rgba(124, 58, 237, 0.55), 0 0 40px 8px rgba(6, 182, 212, 0.35)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
