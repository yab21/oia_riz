"use client";

import { useReportWebVitals } from "next/web-vitals";
import { webVitalsConfig, analyticsConfig } from "./config";
import { analytics } from "./tracking";
import { onCLS, onFCP, onINP, onLCP, onTTFB, Metric } from "web-vitals";

// Interface pour les métriques Web Vitals
export interface WebVitalMetric {
  id: string;
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
  delta: number;
  entries: PerformanceEntry[];
  navigationType: string;
}

// Configuration des seuils de performance OIA RIZ
export const PERFORMANCE_THRESHOLDS = {
  LCP: { good: 2500, needsImprovement: 4000 },
  INP: { good: 200, needsImprovement: 500 },
  CLS: { good: 0.1, needsImprovement: 0.25 },
  FCP: { good: 1800, needsImprovement: 3000 },
  TTFB: { good: 800, needsImprovement: 1800 },
} as const;

// Types pour l'attribution Web Vitals
export interface WebVitalWithAttribution extends Metric {
  attribution?: {
    // Attribution spécifique selon le type de métrique
    [key: string]: any;
  };
}

// Évaluation de la performance
export function evaluateMetric(
  name: string,
  value: number
): "good" | "needs-improvement" | "poor" {
  const thresholds =
    PERFORMANCE_THRESHOLDS[name as keyof typeof PERFORMANCE_THRESHOLDS];
  if (!thresholds) return "good";

  if (value <= thresholds.good) return "good";
  if (value <= thresholds.needsImprovement) return "needs-improvement";
  return "poor";
}

// Fonction pour évaluer la performance selon les seuils OIA RIZ
export function evaluateMetricRating(
  name: string,
  value: number
): "good" | "needs-improvement" | "poor" {
  const thresholds = webVitalsConfig.thresholds;

  switch (name) {
    case "LCP":
      return value <= 2500
        ? "good"
        : value <= 4000
          ? "needs-improvement"
          : "poor";
    case "INP":
      return value <= 200
        ? "good"
        : value <= 500
          ? "needs-improvement"
          : "poor";
    case "CLS":
      return value <= 0.1
        ? "good"
        : value <= 0.25
          ? "needs-improvement"
          : "poor";
    case "TTFB":
      return value <= 800
        ? "good"
        : value <= 1800
          ? "needs-improvement"
          : "poor";
    case "FCP":
      return value <= 1800
        ? "good"
        : value <= 3000
          ? "needs-improvement"
          : "poor";
    default:
      return "good";
  }
}

// Fonction pour formater la valeur selon le type de métrique
export function formatMetricValue(name: string, value: number): number {
  switch (name) {
    case "CLS":
      return Math.round(value * 1000) / 1000; // 3 décimales pour CLS
    case "LCP":
    case "INP":
    case "TTFB":
    case "FCP":
      return Math.round(value); // Millisecondes entières
    default:
      return Math.round(value * 100) / 100; // 2 décimales par défaut
  }
}

// Fonction de rapport Web Vitals améliorée
export function reportWebVitals(metric: WebVitalWithAttribution) {
  const rating = evaluateMetric(metric.name, metric.value);

  // Données enrichies pour l'analytics
  const enrichedMetric = {
    ...metric,
    rating,
    timestamp: new Date().toISOString(),
    pathname: window.location.pathname,
    url: window.location.href,
    userAgent: navigator.userAgent,
    connectionType: (navigator as any).connection?.effectiveType,
    deviceMemory: (navigator as any).deviceMemory,
    hardwareConcurrency: navigator.hardwareConcurrency,
  };

  // Envoi vers l'API analytics
  sendToAnalytics(enrichedMetric);

  // Log en développement
  if (process.env.NODE_ENV === "development") {
    console.log(`📊 Web Vital [${metric.name}]:`, {
      value: metric.value,
      rating,
      attribution: metric.attribution,
    });
  }

  // Alertes pour les métriques critiques
  if (rating === "poor") {
    console.warn(`⚠️ Poor ${metric.name} performance:`, {
      value: metric.value,
      threshold:
        PERFORMANCE_THRESHOLDS[
          metric.name as keyof typeof PERFORMANCE_THRESHOLDS
        ],
      attribution: metric.attribution,
    });
  }
}

// Envoi des métriques vers l'API
async function sendToAnalytics(metric: any) {
  try {
    const body = JSON.stringify(metric);
    const url = "/api/analytics/web-vitals";

    // Utilisation de sendBeacon pour la fiabilité
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, body);
    } else {
      // Fallback avec fetch
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      });
    }
  } catch (error) {
    console.error("Failed to send Web Vitals:", error);
  }
}

// Initialisation du monitoring Web Vitals avec attribution
export function initWebVitals() {
  // Configuration avec attribution pour debugging
  const options = {
    reportAllChanges: process.env.NODE_ENV === "development",
  };

  // Monitoring de toutes les métriques Core Web Vitals
  onCLS(reportWebVitals, options);
  onFCP(reportWebVitals, options);
  onINP(reportWebVitals, options);
  onLCP(reportWebVitals, options);
  onTTFB(reportWebVitals, options);
}

// Monitoring en temps réel avec PerformanceObserver
export function initPerformanceMonitoring() {
  if (typeof window === "undefined") return;

  // Observer pour les Long Tasks (impact sur FID)
  if ("PerformanceObserver" in window) {
    try {
      const longTaskObserver = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn("🐌 Long Task detected:", {
              duration: entry.duration,
              startTime: entry.startTime,
              name: entry.name,
            });
          }
        }
      });
      longTaskObserver.observe({ entryTypes: ["longtask"] });
    } catch (e) {
      // PerformanceObserver not supported
    }

    // Observer pour les Layout Shifts (CLS)
    try {
      const clsObserver = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if ((entry as any).hadRecentInput) continue;

          console.log("📐 Layout Shift:", {
            value: (entry as any).value,
            sources: (entry as any).sources?.map((source: any) => ({
              element: source.node?.tagName,
              previousRect: source.previousRect,
              currentRect: source.currentRect,
            })),
          });
        }
      });
      clsObserver.observe({ entryTypes: ["layout-shift"] });
    } catch (e) {
      // Layout shift observer not supported
    }
  }
}

// Fonction utilitaire pour mesurer les performances personnalisées
export function measurePerformance(
  name: string,
  fn: () => void | Promise<void>
) {
  const start = performance.now();

  const finish = () => {
    const duration = performance.now() - start;
    console.log(`⏱️ Performance [${name}]:`, `${duration.toFixed(2)}ms`);

    // Envoi de la métrique personnalisée
    sendToAnalytics({
      name: `custom_${name}`,
      value: duration,
      rating:
        duration < 100 ? "good" : duration < 300 ? "needs-improvement" : "poor",
      timestamp: new Date().toISOString(),
      pathname: window.location.pathname,
    });
  };

  if (fn.constructor.name === "AsyncFunction") {
    return (fn() as Promise<void>).finally(finish);
  } else {
    fn();
    finish();
  }
}

// Fonction pour obtenir les métriques de performance actuelles
export function getCurrentPerformanceMetrics(): Record<string, number> {
  const metrics: Record<string, number> = {};

  // Navigation Timing API
  if ("performance" in window && "getEntriesByType" in performance) {
    const navigation = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming;

    if (navigation) {
      metrics.TTFB = navigation.responseStart - navigation.requestStart;
      metrics.domContentLoaded =
        navigation.domContentLoadedEventEnd - navigation.navigationStart;
      metrics.loadComplete =
        navigation.loadEventEnd - navigation.navigationStart;
    }

    // Paint Timing API
    const paintEntries = performance.getEntriesByType("paint");
    paintEntries.forEach(entry => {
      if (entry.name === "first-contentful-paint") {
        metrics.FCP = entry.startTime;
      }
    });

    // Largest Contentful Paint
    const lcpEntries = performance.getEntriesByType("largest-contentful-paint");
    if (lcpEntries.length > 0) {
      metrics.LCP = lcpEntries[lcpEntries.length - 1].startTime;
    }
  }

  return metrics;
}

// Fonction pour surveiller les métriques en temps réel
export function startPerformanceMonitoring() {
  if (!("performance" in window)) return;

  // Observer pour LCP
  if ("PerformanceObserver" in window) {
    try {
      const lcpObserver = new PerformanceObserver(list => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];

        if (lastEntry) {
          const rating = evaluateMetricRating("LCP", lastEntry.startTime);

          if (rating === "poor") {
            console.warn("🐌 LCP Performance Issue:", {
              value: Math.round(lastEntry.startTime),
              element: (lastEntry as any).element,
              url: (lastEntry as any).url,
            });
          }
        }
      });

      lcpObserver.observe({ entryTypes: ["largest-contentful-paint"] });
    } catch (error) {
      console.warn("Could not start LCP monitoring:", error);
    }

    // Observer pour les Layout Shifts
    try {
      const clsObserver = new PerformanceObserver(list => {
        let clsValue = 0;

        list.getEntries().forEach(entry => {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        });

        if (clsValue > 0.1) {
          console.warn("📐 CLS Performance Issue:", {
            value: Math.round(clsValue * 1000) / 1000,
            entries: list.getEntries().length,
          });
        }
      });

      clsObserver.observe({ entryTypes: ["layout-shift"] });
    } catch (error) {
      console.warn("Could not start CLS monitoring:", error);
    }
  }
}

// Fonction utilitaire pour obtenir un rapport de performance
export function getPerformanceReport(): {
  metrics: Record<string, number>;
  ratings: Record<string, string>;
  recommendations: string[];
} {
  const metrics = getCurrentPerformanceMetrics();
  const ratings: Record<string, string> = {};
  const recommendations: string[] = [];

  Object.entries(metrics).forEach(([name, value]) => {
    const rating = evaluateMetricRating(name, value);
    ratings[name] = rating;

    if (rating === "poor") {
      switch (name) {
        case "LCP":
          recommendations.push(
            "Optimiser les images et réduire le temps de réponse serveur"
          );
          break;
        case "INP":
          recommendations.push(
            "Réduire le JavaScript bloquant et optimiser les interactions"
          );
          break;
        case "CLS":
          recommendations.push(
            "Stabiliser les éléments de mise en page et éviter les décalages"
          );
          break;
        case "TTFB":
          recommendations.push(
            "Optimiser la configuration serveur et le cache"
          );
          break;
        case "FCP":
          recommendations.push(
            "Optimiser le rendu initial et les ressources critiques"
          );
          break;
      }
    }
  });

  return { metrics, ratings, recommendations };
}

// Hook React pour le reporting Web Vitals
export function useWebVitalsReporting() {
  const reportWebVital = (metric: Metric) => {
    reportWebVitals(metric as WebVitalWithAttribution);
  };

  return { reportWebVital };
}
