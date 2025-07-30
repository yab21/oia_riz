"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { track } from "@vercel/analytics";
import {
  analyticsConfig,
  webVitalsConfig,
  errorTrackingConfig,
  type AnalyticsEvent,
  type AnalyticsCategory,
  type EventParams,
} from "./config";

// Helper function to filter out undefined values
function filterUndefinedValues(obj: Record<string, any>): Record<string, any> {
  const filtered: Record<string, any> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      filtered[key] = value;
    }
  }
  return filtered;
}

// Classe principale pour le tracking analytics
export class AnalyticsTracker {
  private static instance: AnalyticsTracker;
  private isInitialized = false;

  private constructor() {}

  static getInstance(): AnalyticsTracker {
    if (!AnalyticsTracker.instance) {
      AnalyticsTracker.instance = new AnalyticsTracker();
    }
    return AnalyticsTracker.instance;
  }

  // Initialisation du tracker
  initialize() {
    if (this.isInitialized) return;

    this.setupErrorTracking();
    this.setupPerformanceTracking();
    this.isInitialized = true;

    console.log("🔍 Analytics tracker initialized for OIA RIZ");
  }

  // Tracking d'événements génériques
  trackEvent(event: AnalyticsEvent | string, params: EventParams = {}) {
    const { category, label, value, custom_parameters } = params;

    // Google Analytics 4
    if (analyticsConfig.googleAnalytics.enabled) {
      sendGAEvent("event", event, {
        event_category: category,
        event_label: label,
        value: value,
        ...custom_parameters,
      });
    }

    // Vercel Analytics
    if (analyticsConfig.vercel.enabled) {
      const trackData: Record<string, any> = {
        label,
        value,
        ...custom_parameters,
      };
      
      if (category) {
        trackData.category = category;
      }
      
      track(event, trackData);
    }

    if (analyticsConfig.vercel.debug) {
      console.log("📊 Analytics Event:", { event, params });
    }
  }

  // Tracking spécifique aux produits OIA RIZ
  trackProductEvent(
    action: "view" | "compare" | "download",
    productData: {
      productId: string;
      productName: string;
      category: string;
      format?: string;
    }
  ) {
    const eventMap = {
      view: analyticsConfig.events.productView,
      compare: analyticsConfig.events.productCompare,
      download: analyticsConfig.events.productDownload,
    };

    this.trackEvent(eventMap[action], {
      category: "products",
      label: productData.productName,
      custom_parameters: filterUndefinedValues({
        product_id: productData.productId,
        product_category: productData.category,
        product_format: productData.format || "unknown",
      }),
    });
  }

  // Tracking des actualités
  trackNewsEvent(
    action: "view" | "share" | "search",
    newsData: {
      articleId?: string;
      articleTitle?: string;
      searchQuery?: string;
      shareMethod?: string;
    }
  ) {
    const eventMap = {
      view: analyticsConfig.events.articleView,
      share: analyticsConfig.events.articleShare,
      search: analyticsConfig.events.newsSearch,
    };

    this.trackEvent(eventMap[action], {
      category: "news",
      label: newsData.articleTitle || newsData.searchQuery,
      custom_parameters: filterUndefinedValues({
        article_id: newsData.articleId,
        search_query: newsData.searchQuery,
        share_method: newsData.shareMethod,
      }),
    });
  }

  // Tracking de l'organigramme
  trackOrganizationEvent(
    action: "chart_view" | "member_view",
    orgData: {
      memberId?: string;
      memberName?: string;
      memberLevel?: string;
      viewType?: "modal" | "card" | "hierarchy";
    }
  ) {
    const eventMap = {
      chart_view: analyticsConfig.events.orgChartView,
      member_view: analyticsConfig.events.memberView,
    };

    this.trackEvent(eventMap[action], {
      category: "organization",
      label: orgData.memberName,
      custom_parameters: filterUndefinedValues({
        member_id: orgData.memberId,
        member_level: orgData.memberLevel,
        view_type: orgData.viewType,
      }),
    });
  }

  // Tracking du formulaire de contact
  trackContactEvent(
    action: "start" | "submit" | "success" | "error",
    contactData: {
      formType?: string;
      errorMessage?: string;
      subject?: string;
    }
  ) {
    const eventMap = {
      start: analyticsConfig.events.contactFormStart,
      submit: analyticsConfig.events.contactFormSubmit,
      success: analyticsConfig.events.contactFormSuccess,
      error: analyticsConfig.events.contactFormError,
    };

    this.trackEvent(eventMap[action], {
      category: "contact",
      label: contactData.subject || contactData.formType,
      custom_parameters: filterUndefinedValues({
        form_type: contactData.formType,
        error_message: contactData.errorMessage,
      }),
    });
  }

  // Tracking de la navigation
  trackNavigation(destination: string, source?: string) {
    this.trackEvent(analyticsConfig.events.navigation, {
      category: "navigation",
      label: destination,
      custom_parameters: filterUndefinedValues({
        destination,
        source: source || "unknown",
      }),
    });
  }

  // Tracking des téléchargements de fichiers
  trackFileDownload(fileName: string, fileType: string, source?: string) {
    this.trackEvent(analyticsConfig.events.fileDownload, {
      category: "engagement",
      label: fileName,
      custom_parameters: filterUndefinedValues({
        file_name: fileName,
        file_type: fileType,
        download_source: source,
      }),
    });
  }

  // Tracking des liens externes
  trackExternalLink(url: string, linkText?: string) {
    this.trackEvent(analyticsConfig.events.externalLink, {
      category: "engagement",
      label: linkText || url,
      custom_parameters: filterUndefinedValues({
        external_url: url,
        link_text: linkText,
      }),
    });
  }

  // Tracking de la profondeur de scroll
  trackScrollDepth(percentage: number, page: string) {
    // Ne tracker que certains seuils pour éviter le spam
    const thresholds = [25, 50, 75, 90, 100];
    if (!thresholds.includes(percentage)) return;

    this.trackEvent(analyticsConfig.events.scrollDepth, {
      category: "engagement",
      label: `${percentage}%`,
      value: percentage,
      custom_parameters: filterUndefinedValues({
        page,
        scroll_percentage: percentage,
      }),
    });
  }

  // Configuration du tracking d'erreurs
  private setupErrorTracking() {
    if (!errorTrackingConfig.enabled) return;

    // Erreurs JavaScript
    window.addEventListener("error", event => {
      this.trackError("javascript", {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error?.stack,
      });
    });

    // Promesses rejetées non gérées
    window.addEventListener("unhandledrejection", event => {
      this.trackError("unhandledRejection", {
        reason: event.reason?.toString(),
        stack: event.reason?.stack,
      });
    });
  }

  // Tracking des erreurs
  private trackError(type: string, errorData: any) {
    this.trackEvent(analyticsConfig.events.errorOccurred, {
      category: "errors",
      label: type,
      custom_parameters: filterUndefinedValues({
        error_type: type,
        error_message: errorData.message || errorData.reason,
        error_filename: errorData.filename,
        error_line: errorData.lineno,
        error_column: errorData.colno,
        user_agent: navigator.userAgent,
        url: window.location.href,
        timestamp: new Date().toISOString(),
      }),
    });

    // Envoyer aussi à l'endpoint d'erreurs si configuré
    if (errorTrackingConfig.endpoint) {
      fetch(errorTrackingConfig.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          ...errorData,
          userAgent: navigator.userAgent,
          url: window.location.href,
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {
        // Ignorer les erreurs d'envoi pour éviter les boucles
      });
    }
  }

  // Configuration du tracking de performance
  private setupPerformanceTracking() {
    // Tracking automatique du temps passé sur la page
    let startTime = Date.now();
    let isVisible = true;

    // Visibilité de la page
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && isVisible) {
        const timeSpent = Date.now() - startTime;
        this.trackEvent(analyticsConfig.events.timeOnPage, {
          category: "engagement",
          value: Math.round(timeSpent / 1000), // en secondes
          custom_parameters: filterUndefinedValues({
            page: window.location.pathname,
            time_spent_seconds: Math.round(timeSpent / 1000),
          }),
        });
        isVisible = false;
      } else if (!document.hidden && !isVisible) {
        startTime = Date.now();
        isVisible = true;
      }
    });

    // Tracking du scroll
    let scrollThresholds = [25, 50, 75, 90, 100];
    let trackedThresholds = new Set<number>();

    const trackScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.body.scrollHeight - window.innerHeight)) *
          100
      );

      scrollThresholds.forEach(threshold => {
        if (scrollPercent >= threshold && !trackedThresholds.has(threshold)) {
          this.trackScrollDepth(threshold, window.location.pathname);
          trackedThresholds.add(threshold);
        }
      });
    };

    window.addEventListener("scroll", trackScroll, { passive: true });
  }
}

// Instance globale du tracker
export const analytics = AnalyticsTracker.getInstance();

// Fonctions utilitaires pour un usage simple
export const trackEvent = (
  event: AnalyticsEvent | string,
  params?: EventParams
) => {
  analytics.trackEvent(event, params);
};

export const trackProductView = (
  productData: Parameters<typeof analytics.trackProductEvent>[1]
) => {
  analytics.trackProductEvent("view", productData);
};

export const trackProductCompare = (
  productData: Parameters<typeof analytics.trackProductEvent>[1]
) => {
  analytics.trackProductEvent("compare", productData);
};

export const trackProductDownload = (
  productData: Parameters<typeof analytics.trackProductEvent>[1]
) => {
  analytics.trackProductEvent("download", productData);
};

export const trackNewsView = (
  newsData: Parameters<typeof analytics.trackNewsEvent>[1]
) => {
  analytics.trackNewsEvent("view", newsData);
};

export const trackContactFormStart = (
  formData?: Parameters<typeof analytics.trackContactEvent>[1]
) => {
  analytics.trackContactEvent("start", formData || {});
};

export const trackNavigation = (destination: string, source?: string) => {
  analytics.trackNavigation(destination, source);
};
