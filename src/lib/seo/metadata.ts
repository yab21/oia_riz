import type { Metadata } from "next";

// Configuration de base pour OIA RIZ
export const siteConfig = {
  name: "OIA RIZ",
  description:
    "Organisation Interprofessionnelle Agricole du Riz - Riz 100% ivoirien, qualité garantie",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://oia-riz.ci",
  ogImage: "/images/og-image.jpg",
  creator: "OIA RIZ",
  keywords: [
    "riz ivoirien",
    "agriculture",
    "Côte d'Ivoire",
    "OIA RIZ",
    "riz local",
    "production rizicole",
    "sécurité alimentaire",
    "agriculture durable",
    "riz de qualité",
    "organisation interprofessionnelle",
  ] as string[],
  authors: [
    {
      name: "OIA RIZ",
      url: "https://oia-riz.ci",
    },
  ] as Array<{ name: string; url: string }>,
  social: {
    facebook: "https://facebook.com/oiariz",
    instagram: "https://instagram.com/oiariz",
    linkedin: "https://linkedin.com/company/oiariz",
    youtube: "https://youtube.com/@oiariz",
  },
} as const;

// Métadonnées de base par défaut
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.creator,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_CI",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - ${siteConfig.description}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@oiariz",
    site: "@oiariz",
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      "fr-CI": siteConfig.url,
      fr: `${siteConfig.url}/fr`,
      en: `${siteConfig.url}/en`,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
  },
  category: "agriculture",
};

// Interface pour les paramètres de métadonnées personnalisées
interface MetadataParams {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  noIndex?: boolean;
}

// Fonction pour créer des métadonnées personnalisées
export function createMetadata({
  title,
  description,
  image,
  url,
  type = "website",
  noIndex = false,
}: MetadataParams = {}): Metadata {
  const metadata: Metadata = {
    title,
    description,
    robots: noIndex ? { index: false, follow: false } : defaultMetadata.robots,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title || defaultMetadata.openGraph?.title,
      description: description || defaultMetadata.openGraph?.description,
      type: type as any,
      url: url ? `${siteConfig.url}${url}` : undefined,
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: title || siteConfig.name,
            },
          ]
        : defaultMetadata.openGraph?.images,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title || defaultMetadata.twitter?.title,
      description: description || defaultMetadata.twitter?.description,
      images: image ? [image] : defaultMetadata.twitter?.images,
    },
    alternates: {
      canonical: url ? `${siteConfig.url}${url}` : siteConfig.url,
    },
  };

  return metadata;
}

// Métadonnées spécifiques pour les pages principales
export const pageMetadata = {
  home: createMetadata({
    title: "Accueil",
    description:
      "OIA RIZ - Organisation Interprofessionnelle Agricole du Riz en Côte d'Ivoire. Découvrez notre riz 100% ivoirien de qualité supérieure et notre engagement pour l'agriculture durable.",
    url: "/",
  }),

  organisation: createMetadata({
    title: "Notre Organisation",
    description:
      "Découvrez l'Organisation Interprofessionnelle Agricole du Riz (OIA RIZ), notre mission, notre vision et notre équipe dédiée au développement de la filière rizicole ivoirienne.",
    url: "/organisation",
  }),

  produits: createMetadata({
    title: "Nos Produits",
    description:
      "Découvrez notre gamme complète de riz 100% ivoirien : riz blanc, riz parfumé, riz étuvé, riz complet et riz bio. Qualité garantie et traçabilité assurée.",
    url: "/produits",
  }),

  actualites: createMetadata({
    title: "Actualités",
    description:
      "Suivez les dernières actualités de la filière rizicole ivoirienne, nos événements, partenariats et innovations dans le secteur agricole.",
    url: "/actualites",
  }),

  contact: createMetadata({
    title: "Contact",
    description:
      "Contactez OIA RIZ pour toute information sur nos produits, partenariats ou opportunités de collaboration. Nous sommes à votre écoute.",
    url: "/contact",
  }),
};

// Fonction pour générer les métadonnées d'un produit
export function createProductMetadata({
  name,
  description,
  image,
  category,
  price,
  availability = "InStock",
}: {
  name: string;
  description: string;
  image?: string;
  category?: string;
  price?: number;
  availability?: "InStock" | "OutOfStock" | "PreOrder";
}): Metadata {
  const title = `${name} | Produits OIA RIZ`;
  const fullDescription = `${description} - Riz 100% ivoirien de qualité garantie par OIA RIZ.`;

  return createMetadata({
    title,
    description: fullDescription,
    image,
    type: "product",
    url: `/produits/${name.toLowerCase().replace(/\s+/g, "-")}`,
  });
}

// Fonction pour générer les métadonnées d'un article
export function createArticleMetadata({
  title,
  description,
  image,
  publishedTime,
  modifiedTime,
  author = "OIA RIZ",
  tags = [],
}: {
  title: string;
  description: string;
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
}): Metadata {
  const fullTitle = `${title} | Actualités OIA RIZ`;

  return {
    ...createMetadata({
      title: fullTitle,
      description,
      image,
      type: "article",
    }),
    openGraph: {
      ...createMetadata({
        title: fullTitle,
        description,
        image,
        type: "article",
      }).openGraph,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [author],
      tags,
    } as any,
    keywords: [...siteConfig.keywords, ...tags],
  };
}

// Fonction pour générer les métadonnées d'une page de comparaison
export function createComparisonMetadata(productNames: string[]): Metadata {
  const title = `Comparer ${productNames.join(" vs ")} | OIA RIZ`;
  const description = `Comparez facilement ${productNames.join(", ")} - Caractéristiques, valeurs nutritionnelles et formats de nos riz 100% ivoiriens.`;

  return createMetadata({
    title,
    description,
    url: `/produits/comparer?products=${productNames.join(",")}`,
  });
}

// Schema.org JSON-LD pour l'organisation
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    foundingDate: "2010",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Abidjan",
      addressLocality: "Abidjan",
      addressCountry: "CI",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+225-XX-XX-XX-XX",
      contactType: "customer service",
      availableLanguage: ["French"],
    },
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.youtube,
    ],
    industry: "Agriculture",
    keywords: siteConfig.keywords.join(", "),
  };
}

// Schema.org JSON-LD pour les produits
export function generateProductSchema({
  name,
  description,
  image,
  category,
  brand = "OIA RIZ",
  offers = {
    price: "Variable",
    priceCurrency: "XOF",
    availability: "InStock",
  },
}: {
  name: string;
  description: string;
  image?: string;
  category?: string;
  brand?: string;
  offers?: {
    price: string | number;
    priceCurrency: string;
    availability: string;
  };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    category,
    image: image ? `${siteConfig.url}${image}` : undefined,
    offers: {
      "@type": "Offer",
      price: offers.price,
      priceCurrency: offers.priceCurrency,
      availability: `https://schema.org/${offers.availability}`,
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
      },
    },
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    countryOfOrigin: {
      "@type": "Country",
      name: "Côte d'Ivoire",
    },
  };
}

// Schema.org JSON-LD pour les articles
export function generateArticleSchema({
  title,
  description,
  image,
  publishedTime,
  modifiedTime,
  author = "OIA RIZ",
}: {
  title: string;
  description: string;
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: image ? [image] : undefined,
    datePublished: publishedTime,
    dateModified: modifiedTime,
    author: {
      "@type": "Organization",
      name: author,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/logo.png`,
      },
    },
  };
}
