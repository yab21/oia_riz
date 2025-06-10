// Configuration analytics pour OIA RIZ
export const analyticsConfig = {
  // Google Analytics 4
  googleAnalytics: {
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-XXXXXXXXXX",
    enabled: process.env.NODE_ENV === "production",
  },

  // Vercel Analytics
  vercel: {
    enabled: process.env.NODE_ENV === "production",
    debug: process.env.NODE_ENV === "development",
  },

  // Configuration des événements personnalisés OIA RIZ
  events: {
    // Navigation
    pageView: "page_view",
    navigation: "navigation_click",

    // Produits
    productView: "product_view",
    productCompare: "product_compare",
    productDownload: "product_download",
    catalogueView: "catalogue_view",

    // Organisation
    orgChartView: "org_chart_view",
    memberView: "member_view",

    // Actualités
    articleView: "article_view",
    articleShare: "article_share",
    newsSearch: "news_search",

    // Contact
    contactFormStart: "contact_form_start",
    contactFormSubmit: "contact_form_submit",
    contactFormSuccess: "contact_form_success",
    contactFormError: "contact_form_error",

    // Engagement
    scrollDepth: "scroll_depth",
    timeOnPage: "time_on_page",
    fileDownload: "file_download",
    externalLink: "external_link_click",

    // Performance
    performanceMetric: "performance_metric",
    errorOccurred: "error_occurred",
  },

  // Catégories d'événements
  categories: {
    engagement: "engagement",
    navigation: "navigation",
    products: "products",
    organization: "organization",
    news: "news",
    contact: "contact",
    performance: "performance",
    errors: "errors",
  },
} as const;

// Types pour TypeScript
export type AnalyticsEvent = keyof typeof analyticsConfig.events;
export type AnalyticsCategory = keyof typeof analyticsConfig.categories;

// Interface pour les paramètres d'événements
export interface EventParams {
  category?: AnalyticsCategory;
  label?: string;
  value?: number;
  custom_parameters?: Record<string, string | number | boolean>;
}

// Configuration des Web Vitals
export const webVitalsConfig = {
  // Seuils de performance selon le cahier des charges
  thresholds: {
    LCP: 2500, // < 2.5s
    FID: 100, // < 100ms
    CLS: 0.1, // < 0.1
    TTFB: 800, // < 800ms
    FCP: 1800, // < 1.8s
  },

  // Configuration d'envoi
  endpoint: "/api/analytics/web-vitals",
  enabled: true,

  // Événements à tracker
  metrics: [
    "CLS",
    "FID",
    "FCP",
    "LCP",
    "TTFB",
    "Next.js-hydration",
    "Next.js-route-change-to-render",
    "Next.js-render",
  ],
} as const;

// Configuration du monitoring d'erreurs
export const errorTrackingConfig = {
  enabled: process.env.NODE_ENV === "production",

  // Types d'erreurs à tracker
  errorTypes: {
    javascript: "javascript_error",
    unhandledRejection: "unhandled_promise_rejection",
    resourceError: "resource_load_error",
    networkError: "network_error",
    chunkLoadError: "chunk_load_error",
  },

  // Endpoint pour l'envoi des erreurs
  endpoint: "/api/analytics/errors",

  // Informations à inclure dans les rapports d'erreur
  includeUserAgent: true,
  includeUrl: true,
  includeTimestamp: true,
  includeStackTrace: true,
} as const;
