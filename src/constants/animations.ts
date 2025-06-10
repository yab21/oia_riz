// constants/animations.ts
export const ANIMATION_CONSTANTS = {
  // Durées (millisecondes)
  DURATION: {
    INSTANT: 150, // Micro-interactions (hover, focus)
    FAST: 250, // Transitions rapides (modal, dropdown)
    NORMAL: 400, // Transitions standards (page, layout)
    SLOW: 600, // Animations complexes (parallax)
    VERY_SLOW: 1000, // Animations de grande ampleur
  },

  // Courbes d'accélération
  EASING: {
    EASE_OUT: [0.25, 0.1, 0.25, 1], // Sortie naturelle
    EASE_IN: [0.4, 0, 1, 1], // Entrée progressive
    EASE_IN_OUT: [0.4, 0, 0.2, 1], // Bidirectionnelle
    ELASTIC: [0.68, -0.55, 0.265, 1.55], // Effet rebond
    SPRING: { damping: 20, stiffness: 300 }, // Animation ressort
  },
} as const;

// Variants d'animation pour Framer Motion
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL / 1000,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
};

export const fadeInLeft = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL / 1000,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
};

export const fadeInRight = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.NORMAL / 1000,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
};

export const scaleOnHover = {
  hover: {
    scale: 1.05,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.FAST / 1000,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
};

export const slideInFromBottom = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.SLOW / 1000,
      ease: ANIMATION_CONSTANTS.EASING.EASE_OUT,
    },
  },
};

export const rotateIn = {
  hidden: {
    opacity: 0,
    rotate: -10,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      duration: ANIMATION_CONSTANTS.DURATION.SLOW / 1000,
      ease: ANIMATION_CONSTANTS.EASING.ELASTIC,
    },
  },
};
