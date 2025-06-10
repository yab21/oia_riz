/**
 * Design Tokens OIA RIZ
 * Constantes pour maintenir la cohérence visuelle
 */

// Palette de couleurs OIA RIZ
export const COLORS = {
  // Couleurs principales
  primary: {
    50: "#f0fdf4",
    100: "#dcfce7",
    200: "#bbf7d0",
    300: "#86efac",
    400: "#4ade80",
    500: "#22c55e", // Couleur principale - Vert agriculture
    600: "#16a34a",
    700: "#15803d",
    800: "#166534",
    900: "#14532d",
    950: "#052e16",
  },

  // Orange Côte d'Ivoire
  secondary: {
    50: "#fff7ed",
    100: "#ffedd5",
    200: "#fed7aa",
    300: "#fdba74",
    400: "#fb923c",
    500: "#ea580c", // Couleur secondaire - Orange CI
    600: "#dc2626",
    700: "#c2410c",
    800: "#9a3412",
    900: "#7c2d12",
    950: "#431407",
  },

  // Gold accent
  accent: {
    50: "#fefce8",
    100: "#fef9c3",
    200: "#fef08a",
    300: "#fde047",
    400: "#facc15",
    500: "#eab308", // Couleur accent - Gold
    600: "#ca8a04",
    700: "#a16207",
    800: "#854d0e",
    900: "#713f12",
    950: "#422006",
  },

  // Couleurs neutres
  neutral: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#64748b",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
    950: "#020617",
  },
} as const;

// Typographie
export const TYPOGRAPHY = {
  fontFamily: {
    sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
    inter: ["var(--font-inter)", "Inter", "sans-serif"],
  },

  fontSize: {
    display: ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }], // 56px
    headline: ["2.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }], // 40px
    title: ["2rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }], // 32px
    subtitle: ["1.5rem", { lineHeight: "1.3", letterSpacing: "0" }], // 24px
    bodyLarge: ["1.125rem", { lineHeight: "1.6", letterSpacing: "0" }], // 18px
    body: ["1rem", { lineHeight: "1.6", letterSpacing: "0" }], // 16px
    bodySmall: ["0.875rem", { lineHeight: "1.5", letterSpacing: "0" }], // 14px
    caption: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.05em" }], // 12px
  },

  fontWeight: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
} as const;

// Espacement
export const SPACING = {
  // Espacement de base (rem)
  xs: "0.25rem", // 4px
  sm: "0.5rem", // 8px
  md: "1rem", // 16px
  lg: "1.5rem", // 24px
  xl: "2rem", // 32px
  "2xl": "3rem", // 48px
  "3xl": "4rem", // 64px
  "4xl": "6rem", // 96px
  "5xl": "8rem", // 128px

  // Espacement de conteneur
  container: {
    padding: "1rem",
    maxWidth: "1280px",
  },

  // Espacement de section
  section: {
    sm: "2rem 0", // 32px vertical
    md: "4rem 0", // 64px vertical
    lg: "6rem 0", // 96px vertical
    xl: "8rem 0", // 128px vertical
  },
} as const;

// Bordures et rayons
export const BORDERS = {
  radius: {
    none: "0",
    sm: "0.125rem", // 2px
    md: "0.375rem", // 6px
    lg: "0.5rem", // 8px
    xl: "0.75rem", // 12px
    "2xl": "1rem", // 16px
    "3xl": "1.5rem", // 24px
    full: "9999px",
  },

  width: {
    0: "0",
    1: "1px",
    2: "2px",
    4: "4px",
    8: "8px",
  },
} as const;

// Ombres
export const SHADOWS = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
  none: "none",
} as const;

// Transitions et animations
export const ANIMATIONS = {
  duration: {
    instant: "150ms",
    fast: "250ms",
    normal: "400ms",
    slow: "600ms",
    slower: "1000ms",
  },

  easing: {
    linear: "linear",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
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
} as const;

// Breakpoints responsive
export const BREAKPOINTS = {
  xs: "475px", // Extra small devices
  sm: "640px", // Small devices
  md: "768px", // Medium devices (tablets)
  lg: "1024px", // Large devices (desktops)
  xl: "1280px", // Extra large devices
  "2xl": "1536px", // 2X large devices
} as const;

// Z-index scale
export const Z_INDEX = {
  hide: -1,
  auto: "auto",
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
} as const;

// Utilitaires de couleurs pour les composants
export const COLOR_UTILITIES = {
  // États des boutons
  button: {
    primary: {
      bg: COLORS.primary[500],
      hover: COLORS.primary[600],
      active: COLORS.primary[700],
      text: "#ffffff",
    },
    secondary: {
      bg: COLORS.secondary[500],
      hover: COLORS.secondary[600],
      active: COLORS.secondary[700],
      text: "#ffffff",
    },
    accent: {
      bg: COLORS.accent[500],
      hover: COLORS.accent[600],
      active: COLORS.accent[700],
      text: COLORS.neutral[900],
    },
  },

  // États des liens
  link: {
    default: COLORS.primary[600],
    hover: COLORS.primary[700],
    visited: COLORS.primary[800],
  },

  // États de focus
  focus: {
    ring: COLORS.primary[500],
    ringOpacity: "0.2",
  },
} as const;

// Export par défaut pour faciliter l'importation
export const DESIGN_TOKENS = {
  colors: COLORS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  borders: BORDERS,
  shadows: SHADOWS,
  animations: ANIMATIONS,
  breakpoints: BREAKPOINTS,
  zIndex: Z_INDEX,
  colorUtilities: COLOR_UTILITIES,
} as const;

export default DESIGN_TOKENS;
