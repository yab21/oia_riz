// Types et interfaces métier OIA RIZ

export interface Organization {
  id: string;
  name: string;
  description: string;
  mission: string;
  vision: string;
  values: string[];
  founded: Date;
  headquarters: Address;
}

export interface Address {
  street: string;
  city: string;
  region: string;
  country: string;
  postalCode: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  description: string;
  longDescription?: string;
  category: ProductCategory;
  formats: ProductFormat[];
  certifications: Certification[];
  nutritionalInfo: NutritionalInfo;
  images: ProductImage[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFormat {
  id: string;
  weight: number;
  unit: "kg" | "g";
  packaging: string; // Plus flexible pour les descriptions
  price?: number;
  currency?: "XOF" | "EUR" | "USD";
}

export interface Certification {
  id: string;
  name: string;
  description: string;
  logo?: string;
  issuer: string;
  validUntil?: Date;
}

export interface NutritionalInfo {
  caloriesPer100g: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  fiber: number;
  vitamins?: string[]; // Plus simple pour affichage
  minerals?: string[]; // Plus simple pour affichage
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  order: number;
}

export type ProductCategory =
  | "riz-blanc"
  | "riz-parfume"
  | "riz-etuve"
  | "riz-complet"
  | "riz-bio";

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  author: Author;
  category: NewsCategory;
  tags?: string[];
  publishedAt: Date;
  updatedAt: Date;
  isPublished: boolean;
  isFeatured?: boolean;
  location?: string;
  eventDate?: {
    start: Date;
    end: Date;
  };
  images?: {
    id: string;
    url: string;
    alt: string;
    caption?: string;
  }[];
  seo?: SEOMetadata;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  bio?: string;
  avatar?: string;
}

export type NewsCategory =
  | "actualites"
  | "evenements"
  | "partenariats"
  | "innovations"
  | "communaute";

export interface SEOMetadata {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

export interface OrganizationMember {
  id: string;
  name: string;
  role: string;
  level: string;
  department: string;
  bio?: string;
  avatar?: string;
  photo?: string;
  email?: string;
  phone?: string;
  contact?: {
    email?: string;
    phone?: string;
  };
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
  };
  isActive: boolean;
  joinedDate: Date;
  region?: string;
}

export type OrganizationLevel =
  | "president-ca" // Président du Conseil d'Administration
  | "bureau-executif" // Membre du Bureau Exécutif
  | "president-regional" // Président Régional
  | "membre-ca" // Membre du Conseil d'Administration
  | "coordinateur"; // Coordinateur local

export interface ContactMessage {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  organization?: string;
  subject: ContactSubject;
  message: string;
  attachments?: ContactAttachment[];
  acceptNewsletter?: boolean;
  status: MessageStatus;
  createdAt: Date;
  updatedAt: Date;
  respondedAt?: Date;
  response?: string;
  metadata?: {
    ip: string;
    userAgent: string;
    referer: string;
  };
}

export interface ContactAttachment {
  name: string;
  size: number;
  type: string;
  url?: string; // URL après upload
  sanityId?: string; // ID de l'asset Sanity
}

export type ContactSubject =
  | "information-produits"
  | "partenariat"
  | "fournisseur"
  | "emploi"
  | "presse"
  | "autre";

export type MessageStatus = "nouveau" | "en-cours" | "repondu" | "archive";
