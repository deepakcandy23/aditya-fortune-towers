import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          50: "#e8f1fa",
          100: "#c5d9f2",
          200: "#9ec0ea",
          300: "#77a6e1",
          400: "#5592db",
          500: "#337dd5",
          600: "#2a70c4",
          700: "#1d5fac",
          800: "#0F4C81",
          900: "#0a3560",
          950: "#062040",
        },
        gold: {
          50: "#fdf9ec",
          100: "#faf0ca",
          200: "#f5e094",
          300: "#efcc5e",
          400: "#e9b830",
          500: "#D4AF37",
          600: "#b8932a",
          700: "#9a7420",
          800: "#7d5c1a",
          900: "#5e4413",
          950: "#3d2b0b",
        },
        surface: {
          DEFAULT: "#ffffff",
          dark: "#0f1117",
          card: "#f8fafc",
          "card-dark": "#1a1f2e",
          border: "#e2e8f0",
          "border-dark": "#2d3748",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      backgroundImage: {
        "royal-gradient": "linear-gradient(135deg, #0F4C81 0%, #1a6fbf 50%, #0a3560 100%)",
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #f0d060 50%, #b8932a 100%)",
        "hero-overlay": "linear-gradient(to bottom, rgba(15,76,129,0.7) 0%, rgba(10,53,96,0.85) 100%)",
        "card-shine": "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 60%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "fade-up-delay": "fadeUp 0.7s ease-out 0.2s forwards",
        "slide-in-left": "slideInLeft 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-slow": "bounce 3s ease-in-out infinite",
        "counter": "counter 2s ease-out forwards",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          from: { opacity: "0", transform: "translateX(-30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(30px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 175, 55, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(212, 175, 55, 0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      boxShadow: {
        "royal": "0 4px 20px rgba(15, 76, 129, 0.25)",
        "royal-lg": "0 10px 40px rgba(15, 76, 129, 0.35)",
        "gold": "0 4px 20px rgba(212, 175, 55, 0.3)",
        "gold-lg": "0 10px 40px rgba(212, 175, 55, 0.4)",
        "card": "0 2px 15px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 8px 30px rgba(0, 0, 0, 0.15)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.12)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
