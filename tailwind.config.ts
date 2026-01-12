import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Modern font system with Geist
        sans: ["var(--font-geist-sans)", "Geist", "system-ui", "sans-serif"],
        mono: [
          "var(--font-geist-mono)",
          "Geist Mono",
          "Consolas",
          "Monaco",
          "monospace",
        ],
        // Google Fonts
        rubik: ["var(--font-rubik)", "Rubik", "sans-serif"], // For titles
        montserrat: ["var(--font-montserrat)", "Montserrat", "sans-serif"], // For h2 elements
        // Typography hierarchy (updated to use Google Fonts)
        display: ["var(--font-rubik)", "Rubik", "sans-serif"], // For large headings/titles
        heading: ["var(--font-montserrat)", "Montserrat", "sans-serif"], // For h2 elements
        body: ["var(--font-geist-sans)", "Geist", "system-ui", "sans-serif"], // Keep Geist for body text
        // Legacy support (can be removed later)
        inter: ["var(--font-geist-sans)", "Geist", "Inter", "sans-serif"],
      },
      fontSize: {
        // Modern typography scale
        xs: ["0.75rem", { lineHeight: "1rem" }], // 12px
        sm: ["0.875rem", { lineHeight: "1.25rem" }], // 14px
        base: ["1rem", { lineHeight: "1.5rem" }], // 16px
        lg: ["1.125rem", { lineHeight: "1.75rem" }], // 18px
        xl: ["1.25rem", { lineHeight: "1.75rem" }], // 20px
        "2xl": ["1.5rem", { lineHeight: "2rem" }], // 24px
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }], // 30px
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }], // 36px
        "5xl": ["3rem", { lineHeight: "1.2" }], // 48px
        "6xl": ["3.75rem", { lineHeight: "1.1" }], // 60px
        "7xl": ["4.5rem", { lineHeight: "1.1" }], // 72px
        "8xl": ["6rem", { lineHeight: "1" }], // 96px
        "9xl": ["8rem", { lineHeight: "1" }], // 128px
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.025em",
        normal: "0em",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
      },
      colors: {
        // Palette de couleurs OIA RIZ basée sur le logo
        "oia-green-dark": "#253e0c", // Vert foncé
        "oia-green-medium": "#648528", // Vert moyen
        "oia-green-light": "#a6c96a", // Vert clair / Jaune verdâtre
        "oia-gold": "#d5b342", // Jaune doré
        "oia-beige": "#f1f1e5", // Blanc cassé / Beige clair

        // Configuration système avec la palette OIA
        primary: {
          DEFAULT: "#648528", // Vert moyen
          50: "#f4f7f0",
          100: "#e6efd8",
          200: "#d0e0b5",
          300: "#b3cc87",
          400: "#9bb862",
          500: "#648528", // Main color
          600: "#567020",
          700: "#45591b",
          800: "#394719",
          900: "#313d18",
          950: "#1a200c",
          foreground: "#f1f1e5", // Beige clair
        },
        secondary: {
          DEFAULT: "#a6c96a", // Vert clair
          50: "#f6faf1",
          100: "#eaf4e0",
          200: "#d6eac4",
          300: "#b8d99a",
          400: "#a6c96a", // Main color
          500: "#7fb347",
          600: "#629036",
          700: "#4d702c",
          800: "#405a26",
          900: "#374c23",
          950: "#1c2810",
          foreground: "#253e0c", // Vert foncé
        },
        accent: {
          DEFAULT: "#d5b342", // Jaune doré
          50: "#fefbf0",
          100: "#fdf4d9",
          200: "#fae7b3",
          300: "#f6d583",
          400: "#f1c051",
          500: "#d5b342", // Main color
          600: "#c19b2a",
          700: "#a17f24",
          800: "#846624",
          900: "#6e5422",
          950: "#3f2e10",
          foreground: "#253e0c", // Vert foncé
        },
        // Couleurs système
        background: "#f1f1e5", // Beige clair
        foreground: "#253e0c", // Vert foncé
        card: {
          DEFAULT: "#f1f1e5", // Beige clair
          foreground: "#253e0c", // Vert foncé
        },
        popover: {
          DEFAULT: "#f1f1e5", // Beige clair
          foreground: "#253e0c", // Vert foncé
        },
        muted: {
          DEFAULT: "#a6c96a", // Vert clair pour les éléments atténués
          foreground: "#253e0c", // Vert foncé
        },
        destructive: {
          DEFAULT: "hsl(0, 84.2%, 60.2%)",
          foreground: "#f1f1e5", // Beige clair
        },
        border: "#a6c96a", // Vert clair pour les bordures
        input: "#f1f1e5", // Beige clair
        ring: "#648528", // Vert moyen pour les focus
        chart: {
          "1": "#648528", // Vert moyen
          "2": "#a6c96a", // Vert clair
          "3": "#d5b342", // Jaune doré
          "4": "#253e0c", // Vert foncé
          "5": "#f1f1e5", // Beige clair
        },
      },
      screens: {
        xs: "475px", // Extra small devices
        sm: "640px", // Small devices
        md: "768px", // Medium devices (tablets)
        lg: "1024px", // Large devices (desktops)
        xl: "1280px", // Extra large devices
        "2xl": "1536px", // 2X large devices
      },
      spacing: {
        "18": "4.5rem", // 72px
        "88": "22rem", // 352px
        "128": "32rem", // 512px
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "fade-in-up": "fadeInUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "bounce-gentle": "bounceGentle 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
