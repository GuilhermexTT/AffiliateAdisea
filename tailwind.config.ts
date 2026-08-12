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
        navy: {
          950: "#06111E", // Deep Navy (Hero background)
          900: "#0A1830", // Dark Navy
          850: "#0F2140",
          800: "#132B54",
        },
        brand: {
          blue: "#176BFF", // Primary Blue
          cyan: "#35C7FF", // Electric / Cyan Accent
          hover: "#0D56D9",
          glow: "rgba(53, 199, 255, 0.15)",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F8FAFC",
          subtle: "#F1F5F9",
          dark: "#081527",
          darkCard: "#0C1D38",
        },
        content: {
          dark: "#0B1526", // Main Dark Text
          muted: "#627087", // Muted Text
          subtle: "#8A99AD",
        },
        border: {
          light: "#DCE6F1",
          subtle: "#E2E8F0",
          dark: "rgba(53, 199, 255, 0.15)",
          darkSubtle: "rgba(255, 255, 255, 0.08)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(11, 21, 38, 0.04), 0 6px 16px rgba(11, 21, 38, 0.03)",
        cardHover: "0 4px 12px rgba(23, 107, 255, 0.06), 0 12px 28px rgba(11, 21, 38, 0.06)",
        cardDark: "0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
        cardDarkHover: "0 8px 32px rgba(23, 107, 255, 0.12), inset 0 1px 0 rgba(53, 199, 255, 0.2)",
        glow: "0 0 35px rgba(53, 199, 255, 0.2)",
        glowBlue: "0 0 40px rgba(23, 107, 255, 0.25)",
      },
      borderRadius: {
        card: "16px",
      },
      animation: {
        "pulse-subtle": "pulseSubtle 4s ease-in-out infinite",
        "signal-flow": "signalFlow 3s linear infinite",
      },
      keyframes: {
        pulseSubtle: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.02)" },
        },
        signalFlow: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
