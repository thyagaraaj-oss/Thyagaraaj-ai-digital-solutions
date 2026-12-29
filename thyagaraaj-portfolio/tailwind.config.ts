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
          DEFAULT: "#071426",
          deep: "#050E1B",
          card: "#10233D",
          elevated: "#152E50",
          border: "#1E3A5F",
        },
        brand: {
          primary: "#2563EB",
          secondary: "#1E40AF",
          accent: "#06B6D4",
          glow: "#3B82F6",
          light: "#60A5FA",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          secondary: "#A9BCD4",
          muted: "#7A94B5",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "blue-mesh":
          "radial-gradient(at 15% 10%, rgba(37, 99, 235, 0.22) 0px, transparent 50%), radial-gradient(at 85% 15%, rgba(6, 182, 212, 0.16) 0px, transparent 48%), radial-gradient(at 50% 85%, rgba(30, 64, 175, 0.2) 0px, transparent 55%)",
        "card-glow":
          "linear-gradient(135deg, rgba(37, 99, 235, 0.14) 0%, rgba(16, 35, 61, 0.85) 55%, rgba(6, 182, 212, 0.08) 100%)",
      },
      boxShadow: {
        "glow-sm": "0 0 20px rgba(37, 99, 235, 0.22)",
        "glow-md": "0 0 36px rgba(37, 99, 235, 0.32)",
        "glow-cyan": "0 0 28px rgba(6, 182, 212, 0.26)",
        card: "0 12px 40px rgba(2, 8, 23, 0.45)",
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
