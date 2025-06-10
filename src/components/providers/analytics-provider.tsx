"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { analytics } from "@/lib/analytics/tracking";
import {
  useWebVitalsReporting,
  startPerformanceMonitoring,
} from "@/lib/analytics/web-vitals";
import { analyticsConfig } from "@/lib/analytics/config";

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const pathname = usePathname();

  // Initialiser le système Web Vitals
  useWebVitalsReporting();

  useEffect(() => {
    // Initialiser le tracker analytics
    analytics.initialize();

    // Démarrer le monitoring de performance
    startPerformanceMonitoring();

    console.log("🔍 OIA RIZ Analytics initialized");
  }, []);

  useEffect(() => {
    // Tracker les changements de page
    if (pathname) {
      analytics.trackEvent(analyticsConfig.events.pageView, {
        category: "navigation",
        custom_parameters: {
          page_path: pathname,
          page_title: document.title,
        },
      });
    }
  }, [pathname]);

  return <>{children}</>;
}
