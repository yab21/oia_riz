// Constantes métier OIA RIZ

export const OIA_CONSTANTS = {
  COMPANY_NAME: "OIA RIZ",
  TAGLINE: "Riz 100% ivoirien, qualité garantie",
  CONTACT_EMAIL: "contact@oiariz.ci",
  PHONE: "+225 XX XX XX XX XX",
  ADDRESS: {
    STREET: "Adresse OIA RIZ",
    CITY: "Abidjan",
    REGION: "Abidjan",
    COUNTRY: "Côte d'Ivoire",
    POSTAL_CODE: "00000",
  },
  SOCIAL_MEDIA: {
    FACEBOOK: "https://facebook.com/oiariz",
    INSTAGRAM: "https://instagram.com/oiariz",
    TWITTER: "https://twitter.com/oiariz",
    LINKEDIN: "https://linkedin.com/company/oiariz",
    YOUTUBE: "https://youtube.com/@oiariz",
  },
} as const;

export const NAVIGATION_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/organisation", label: "Organisation" },
  { href: "/produits", label: "Nos produits" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
] as const;

export const PRODUCT_CATEGORIES = {
  "riz-blanc": "Riz blanc",
  "riz-parfume": "Riz parfumé",
  "riz-etuve": "Riz étuvé",
  "riz-complet": "Riz complet",
  "riz-bio": "Riz bio",
} as const;

export const NEWS_CATEGORIES = {
  actualites: "Actualités",
  evenements: "Événements",
  partenariats: "Partenariats",
  innovations: "Innovations",
  communaute: "Communauté",
} as const;

export const CONTACT_SUBJECTS = {
  "information-produits": "Information sur les produits",
  partenariat: "Partenariat",
  fournisseur: "Devenir fournisseur",
  emploi: "Opportunités d'emploi",
  presse: "Relations presse",
  autre: "Autre demande",
} as const;

export const ORGANIZATION_LEVELS = {
  "president-ca": "Président du Conseil d'Administration",
  "bureau-executif": "Membre du Bureau Exécutif",
  "president-regional": "Président Régional",
  "membre-ca": "Membre du Conseil d'Administration",
  coordinateur: "Coordinateur local",
} as const;
