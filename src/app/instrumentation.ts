// Instrumentation côté serveur pour OIA RIZ
export async function register() {
  // Initialisation du monitoring côté serveur
  if (process.env.NODE_ENV === "production") {
    console.log("🚀 OIA RIZ - Server instrumentation initialized");

    // Configuration des métriques serveur
    setupServerMetrics();

    // Configuration du monitoring d'erreurs serveur
    setupServerErrorTracking();
  }
}

function setupServerMetrics() {
  // Monitoring des performances serveur
  if (typeof performance !== "undefined") {
    performance.mark("oia-riz-server-init");

    // Log des métriques importantes au démarrage
    process.nextTick(() => {
      const memoryUsage = process.memoryUsage();
      console.log("📊 Server Metrics:", {
        memory: {
          rss: Math.round(memoryUsage.rss / 1024 / 1024) + "MB",
          heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024) + "MB",
          heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024) + "MB",
        },
        uptime: Math.round(process.uptime()) + "s",
        nodeVersion: process.version,
      });
    });
  }
}

function setupServerErrorTracking() {
  // Gestion des erreurs non capturées
  process.on("uncaughtException", error => {
    console.error("🚨 Uncaught Exception:", error);

    // En production, on pourrait envoyer vers un service de monitoring
    if (process.env.NODE_ENV === "production") {
      // Exemple: Sentry, LogRocket, etc.
      // sendErrorToMonitoringService(error)
    }
  });

  process.on("unhandledRejection", (reason, promise) => {
    console.error("🚨 Unhandled Rejection at:", promise, "reason:", reason);

    if (process.env.NODE_ENV === "production") {
      // sendErrorToMonitoringService(reason)
    }
  });
}
