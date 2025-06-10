"use client";

import { useState, useEffect } from "react";

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // Vérifier si on est côté client
    if (typeof window === "undefined") return;

    const media = window.matchMedia(query);

    // Définir l'état initial
    setMatches(media.matches);

    // Fonction de callback pour les changements
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Ajouter l'écouteur
    media.addEventListener("change", listener);

    // Nettoyer l'écouteur au démontage
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}

// Hook spécialisé pour les breakpoints OIA RIZ
export function useBreakpoint() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return {
    isMobile,
    isTablet,
    isDesktop,
    // Helpers
    isMobileOrTablet: isMobile || isTablet,
    isTabletOrDesktop: isTablet || isDesktop,
  };
}
