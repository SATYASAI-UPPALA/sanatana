/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: "#FF6B00",
          light: "#FF8C33",
          dark: "#CC5500",
        },
        maroon: {
          DEFAULT: "#800000",
          dark: "#600000",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C84A",
          dark: "#A88620",
        },
        cream: "var(--bg)",
        ivory: "#FFFFF0",
        "temple-brown": "#8B4513",
        theme: {
          bg: "var(--bg)",
          surface: "var(--surface)",
          text: "var(--text)",
          muted: "var(--muted)",
          accent: "var(--accent)",
          "accent-secondary": "var(--accent-secondary)",
          "accent-text": "var(--accent-text)",
          border: "var(--border)",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Palatino Linotype", "serif"],
        sans: ["Segoe UI", "Arial", "sans-serif"],
        devanagari: ["Noto Serif Devanagari", "serif"],
        telugu: ["Noto Serif Telugu", "serif"],
        tamil: ["Noto Serif Tamil", "serif"],
        kannada: ["Noto Serif Kannada", "serif"],
        malayalam: ["Noto Serif Malayalam", "serif"],
        gujarati: ["Noto Serif Gujarati", "serif"],
        bengali: ["Noto Serif Bengali", "serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        shimmer: "shimmer 2s linear infinite",
        "bounce-once": "bounceOnce 0.55s ease-out 1",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          from: { textShadow: "0 0 10px rgba(212,175,55,0.3)" },
          to: { textShadow: "0 0 25px rgba(212,175,55,0.8)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        bounceOnce: {
          "0%": { transform: "translate(-50%, 16px)", opacity: "0" },
          "60%": { transform: "translate(-50%, -4px)", opacity: "1" },
          "100%": { transform: "translate(-50%, 0)", opacity: "1" },
        },
      },
      backgroundImage: {
        "gradient-saffron":
          "linear-gradient(135deg, #FF6B00 0%, #D4AF37 50%, #FF8C33 100%)",
        "mandala-radial":
          "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
  safelist: [
    "bg-cream",
    "bg-amber-50",
    "animate-float",
    "animate-glow",
    "animate-bounce-once",
    "font-devanagari",
    "font-telugu",
    "font-tamil",
    "font-kannada",
    "font-malayalam",
    "font-gujarati",
    "font-bengali",
  ],
};
