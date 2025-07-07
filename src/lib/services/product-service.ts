import { client } from "@/lib/sanity/client";
import { Product, ProductCategory } from "@/types/oia";

// Mapping entre les catégories URL (kebab-case) et les catégories Sanity (Title Case)
const CATEGORY_MAPPING: Record<string, string> = {
  "riz-blanc": "Riz Blanc",
  "riz-parfume": "Riz Parfumé",
  "riz-etuve": "Riz Étuvé",
  "riz-complet": "Riz Complet",
  "riz-bio": "Riz Bio",
};

// Mapping inverse pour convertir de Sanity vers URL
const REVERSE_CATEGORY_MAPPING: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_MAPPING).map(([key, value]) => [value, key])
);

// Requêtes GROQ pour Sanity
const PRODUCT_QUERY = `
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    longDescription,
    category,
    isActive,
    "images": images[] {
      _key,
      "url": asset->url,
      alt,
      isPrimary,
      order
    },
    formats[] {
      _key,
      weight,
      unit,
      packaging,
      price,
      currency
    },
    certifications[] {
      _key,
      name,
      description,
      "logo": logo.asset->url,
      issuer,
      validUntil
    },
    nutritionalInfo {
      caloriesPer100g,
      protein,
      carbohydrates,
      fat,
      fiber,
      vitamins,
      minerals
    },
    _createdAt,
    _updatedAt
  }
`;

const PRODUCTS_QUERY = `
  *[_type == "product" && isActive == true] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    category,
    "primaryImage": coalesce(
      images[isPrimary == true][0],
      images[0]
    ) {
      "url": asset->url,
      alt
    },
    formats[0] {
      weight,
      unit,
      packaging,
      price,
      currency
    },
    _createdAt
  }
`;

const PRODUCTS_BY_CATEGORY_QUERY = `
  *[_type == "product" && isActive == true && category == $category] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    category,
    "primaryImage": coalesce(
      images[isPrimary == true][0],
      images[0]
    ) {
      "url": asset->url,
      alt
    },
    formats[0] {
      weight,
      unit,
      packaging,
      price,
      currency
    },
    _createdAt
  }
`;

const SEARCH_PRODUCTS_QUERY = `
  *[_type == "product" && isActive == true && (
    name match $searchTerm + "*" ||
    description match $searchTerm + "*" ||
    category match $searchTerm + "*"
  )] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    category,
    "primaryImage": coalesce(
      images[isPrimary == true][0],
      images[0]
    ) {
      "url": asset->url,
      alt
    },
    formats[0] {
      weight,
      unit,
      packaging,
      price,
      currency
    },
    _createdAt
  }
`;

const RELATED_PRODUCTS_QUERY = `
  *[_type == "product" && isActive == true && category == $category && _id != $productId][0...4] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    category,
    "primaryImage": coalesce(
      images[isPrimary == true][0],
      images[0]
    ) {
      "url": asset->url,
      alt
    },
    formats[0] {
      weight,
      unit,
      packaging,
      price,
      currency
    }
  }
`;

/**
 * Service de gestion des produits
 */
export class ProductService {
  /**
   * Récupère un produit par son slug
   */
  static async getProduct(slug: string): Promise<Product | null> {
    try {
      const product = await client.fetch(PRODUCT_QUERY, { slug });

      if (!product) {
        return null;
      }

      return {
        id: product._id,
        name: product.name,
        description: product.description,
        longDescription: product.longDescription,
        category: product.category,
        formats:
          product.formats?.map((format: Record<string, unknown>) => ({
            id: format._key,
            weight: format.weight,
            unit: format.unit,
            packaging: format.packaging,
            price: format.price,
            currency: format.currency,
          })) || [],
        certifications:
          product.certifications?.map((cert: Record<string, unknown>) => ({
            id: cert._key,
            name: cert.name,
            description: cert.description,
            logo: cert.logo,
            issuer: cert.issuer,
            validUntil: cert.validUntil
              ? new Date(cert.validUntil as string)
              : undefined,
          })) || [],
        nutritionalInfo: product.nutritionalInfo || {
          caloriesPer100g: 0,
          protein: 0,
          carbohydrates: 0,
          fat: 0,
          fiber: 0,
        },
        images:
          product.images?.map((image: Record<string, unknown>) => ({
            id: image._key,
            url: image.url,
            alt: image.alt || product.name,
            isPrimary: image.isPrimary || false,
            order: image.order || 0,
          })) || [],
        isActive: product.isActive,
        createdAt: new Date(product._createdAt as string),
        updatedAt: new Date(product._updatedAt as string),
      };
    } catch {
      return null;
    }
  }

  /**
   * Récupère tous les produits actifs
   */
  static async getProducts(filters?: {
    category?: ProductCategory;
    search?: string;
    limit?: number;
  }): Promise<Product[]> {
    try {
      let query = PRODUCTS_QUERY;
      let params: Record<string, unknown> = {};

      if (filters?.category) {
        query = PRODUCTS_BY_CATEGORY_QUERY;
        // Convertir la catégorie URL vers le format Sanity
        const sanityCategory =
          CATEGORY_MAPPING[filters.category] || filters.category;
        params.category = sanityCategory;
      }

      if (filters?.search) {
        query = SEARCH_PRODUCTS_QUERY;
        params.searchTerm = filters.search;
      }

      if (filters?.limit) {
        query += `[0...${filters.limit}]`;
      }

      const products = await client.fetch(query, params);

      return products.map((product: Record<string, unknown>) => ({
        id: product._id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        category:
          REVERSE_CATEGORY_MAPPING[product.category as string] ||
          product.category,
        formats: product.formats ? [product.formats] : [],
        certifications: [],
        nutritionalInfo: {
          caloriesPer100g: 0,
          protein: 0,
          carbohydrates: 0,
          fat: 0,
          fiber: 0,
        },
        images: product.primaryImage
          ? [
              {
                id: "primary",
                url: (product.primaryImage as any).url,
                alt: (product.primaryImage as any).alt || product.name,
                isPrimary: true,
                order: 0,
              },
            ]
          : [],
        isActive: true,
        createdAt: new Date(product._createdAt as string),
        updatedAt: new Date(product._createdAt as string),
      }));
    } catch {
      return [];
    }
  }

  /**
   * Récupère les produits similaires
   */
  static async getRelatedProducts(
    productId: string,
    category: ProductCategory
  ): Promise<Product[]> {
    try {
      const products = await client.fetch(RELATED_PRODUCTS_QUERY, {
        productId,
        category,
      });

      return products.map((product: Record<string, unknown>) => ({
        id: product._id,
        name: product.name,
        slug: product.slug,
        description: product.description,
        category: product.category,
        formats: product.formats ? [product.formats] : [],
        certifications: [],
        nutritionalInfo: {
          caloriesPer100g: 0,
          protein: 0,
          carbohydrates: 0,
          fat: 0,
          fiber: 0,
        },
        images: product.primaryImage
          ? [
              {
                id: "primary",
                url: (product.primaryImage as any).url,
                alt: (product.primaryImage as any).alt || product.name,
                isPrimary: true,
                order: 0,
              },
            ]
          : [],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));
    } catch {
      return [];
    }
  }

  /**
   * Récupère les catégories de produits disponibles
   */
  static async getProductCategories(): Promise<ProductCategory[]> {
    try {
      const categories = await client.fetch(`
        *[_type == "product" && isActive == true] {
          category
        } | order(category asc)
      `);

      const uniqueCategories = [
        ...new Set(
          categories.map((item: Record<string, unknown>) => item.category)
        ),
      ];
      return uniqueCategories as ProductCategory[];
    } catch {
      return [];
    }
  }

  /**
   * Génère un slug à partir du nom du produit
   */
  static generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
      .replace(/[^a-z0-9\s-]/g, "") // Supprime les caractères spéciaux
      .replace(/\s+/g, "-") // Remplace les espaces par des tirets
      .replace(/-+/g, "-") // Supprime les tirets multiples
      .trim();
  }

  /**
   * Formate le prix d'un produit
   */
  static formatPrice(price: number, currency: string = "XOF"): string {
    const formatter = new Intl.NumberFormat("fr-CI", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    return formatter.format(price);
  }

  /**
   * Formate le poids d'un produit
   */
  static formatWeight(weight: number, unit: string): string {
    if (unit === "kg" && weight < 1) {
      return `${weight * 1000}g`;
    }
    return `${weight}${unit}`;
  }
}

// Fonctions utilitaires pour les composants
export const getProduct = ProductService.getProduct;
export const getProducts = ProductService.getProducts;
export const getRelatedProducts = ProductService.getRelatedProducts;
export const getProductCategories = ProductService.getProductCategories;
