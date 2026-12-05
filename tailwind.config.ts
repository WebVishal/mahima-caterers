import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FAF6EF",
          100: "#F4EBD9",
          200: "#E8D9BE",
          300: "#D7C19C",
        },
        marigold: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#F59E0B",
          500: "#E07B00",
          600: "#B85D00",
        },
        saffron: {
          400: "#FF7A1A",
          500: "#E05A00",
        },
        sindoor: {
          500: "#C81E1E",
          600: "#A81620",
          700: "#8A101B",
        },
        maroon: {
          700: "#7A1324",
          800: "#5C0C1A",
          900: "#420813",
          950: "#2B040C",
        },
        rani: {
          50: "#FDF2F8",
          100: "#FCE7F3",
          200: "#FBCFE8",
          500: "#D81B60",
          600: "#AD1457",
        },
        champagne: {
          100: "#FBF3DF",
          200: "#F2DFB4",
          300: "#E2C17A",
          400: "#CFA04B",
          500: "#B5822D",
          600: "#8E611B",
        },
        emerald: {
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
        },
        peach: {
          50: "#FFF6F1",
          100: "#FFE5D8",
          200: "#FFC9B0",
        },
        ink: {
          900: "#241317",
          700: "#4A2E34",
          500: "#6E5258",
          400: "#94777D",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        heading: ["var(--font-serif)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
        devanagari: ["var(--font-devanagari)", "serif"],
      },
      boxShadow: {
        royal: "0 20px 50px -15px rgba(66, 8, 19, 0.14)",
        "royal-lg": "0 30px 70px -20px rgba(66, 8, 19, 0.24)",
        champagne: "0 14px 36px -12px rgba(181, 130, 45, 0.28)",
      },
      keyframes: {
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(1.5deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-12px) translateX(6px)" },
        },
        mandalaSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        petalFall: {
          "0%": {
            transform: "translateY(-10vh) translateX(0px) rotate(0deg)",
            opacity: "0",
          },
          "15%": { opacity: "0.75" },
          "85%": { opacity: "0.6" },
          "100%": {
            transform: "translateY(95vh) translateX(35px) rotate(220deg)",
            opacity: "0",
          },
        },
        diyaGlow: {
          "0%, 100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
      },
      animation: {
        "float-gentle": "floatGentle 6s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "mandala-spin": "mandalaSpin 75s linear infinite",
        "petal-fall": "petalFall 14s linear infinite",
        "diya-glow": "diyaGlow 3s ease-in-out infinite",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
