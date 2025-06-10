// Instrumentation côté client pour OIA RIZ
// Ce fichier s'exécute avant le démarrage de l'application

// Initialisation des métriques de performance
if (typeof performance !== "undefined") {
  performance.mark("oia-riz-client-init");
}

// Configuration du tracking d'erreurs global
window.addEventListener("error", event => {
  // Log des erreurs en développement
  if (process.env.NODE_ENV === "development") {
    console.error("🚨 Client Error:", {
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      stack: event.error?.stack,
    });
  }

  // En production, les erreurs seront gérées par le système analytics
  // qui sera initialisé après le chargement de l'app
});

// Tracking des promesses rejetées
window.addEventListener("unhandledrejection", event => {
  if (process.env.NODE_ENV === "development") {
    console.error("🚨 Unhandled Promise Rejection:", event.reason);
  }
});

// Initialisation des métriques de chargement
if (typeof window !== "undefined") {
  // Marquer le début du chargement client
  const startTime = Date.now();

  // Attendre que le DOM soit prêt
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      const domLoadTime = Date.now() - startTime;
      console.log("📊 DOM Load Time:", domLoadTime + "ms");
    });
  }

  // Marquer quand la page est complètement chargée
  window.addEventListener("load", () => {
    const totalLoadTime = Date.now() - startTime;
    console.log("📊 Total Load Time:", totalLoadTime + "ms");

    // Marquer la fin de l'initialisation
    if (typeof performance !== "undefined") {
      performance.mark("oia-riz-client-ready");

      // Mesurer le temps d'initialisation
      try {
        performance.measure(
          "oia-riz-init-duration",
          "oia-riz-client-init",
          "oia-riz-client-ready"
        );

        const measure = performance.getEntriesByName(
          "oia-riz-init-duration"
        )[0];
        console.log(
          "📊 Client Init Duration:",
          Math.round(measure.duration) + "ms"
        );
      } catch (error) {
        // Ignorer les erreurs de mesure
      }
    }
  });
}

// Configuration des observateurs de performance précoces
if (typeof window !== "undefined" && "PerformanceObserver" in window) {
  try {
    // Observer pour les ressources critiques
    const resourceObserver = new PerformanceObserver(list => {
      list.getEntries().forEach(entry => {
        const resource = entry as PerformanceResourceTiming;

        // Alerter sur les ressources lentes en développement
        if (
          process.env.NODE_ENV === "development" &&
          resource.duration > 1000
        ) {
          console.warn("🐌 Slow Resource:", {
            name: resource.name,
            duration: Math.round(resource.duration) + "ms",
            type: resource.initiatorType,
          });
        }
      });
    });

    resourceObserver.observe({ entryTypes: ["resource"] });
  } catch (error) {
    // Les PerformanceObserver ne sont pas supportés partout
  }
}

console.log("🔍 OIA RIZ - Client instrumentation initialized");
