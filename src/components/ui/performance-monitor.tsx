"use client";

import { useEffect } from "react";
import {
  initWebVitals,
  initPerformanceMonitoring,
} from "@/lib/analytics/web-vitals";

export function PerformanceMonitor() {
  useEffect(() => {
    // Initialiser le monitoring Web Vitals uniquement en développement
    if (process.env.NODE_ENV === "development") {
      initWebVitals();
      initPerformanceMonitoring();
    }
  }, []);

  // Ce composant ne rend rien visuellement
  return null;
}
