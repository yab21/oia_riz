import { Product, ProductCategory } from "@/types/oia";
import { STATIC_PRODUCTS } from "@/data/products";

// Mapping entre les catégories URL (kebab-case) et les catégories d'affichage
const CATEGORY_MAPPING: Record<string, string> = {
  "riz-blanc": "Riz Blanc",
  "riz-parfume": "Riz Parfumé", 
  "riz-etuve": "Riz Étuvé",
  "riz-complet": "Riz Complet",
  "riz-bio": "Riz Bio",
  "riz-local": "Riz Local",
  "riz-paddy": "Riz Paddy",
};

// Mapping inverse pour convertir vers URL
const REVERSE_CATEGORY_MAPPING: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_MAPPING).map(([key, value]) => [value, key])
);

/**
 * Service de gestion des produits avec données statiques
 */
export class ProductService {
  /**
   * Récupère un produit par son slug
   */
  static async getProduct(slug: string): Promise<Product | null> {
    try {
      const product = STATIC_PRODUCTS.find(p => p.slug === slug);
      return product || null;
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
      let products = STATIC_PRODUCTS.filter(p => p.isActive);

      // Filtrage par catégorie
      if (filters?.category) {
        const sanityCategory = CATEGORY_MAPPING[filters.category] || filters.category;
        products = products.filter(p => p.category === sanityCategory);
      }

      // Filtrage par recherche
      if (filters?.search) {
        const searchTerm = filters.search.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(searchTerm) ||
          p.description.toLowerCase().includes(searchTerm) ||
          p.category.toLowerCase().includes(searchTerm)
        );
      }

      // Limitation du nombre de résultats
      if (filters?.limit) {
        products = products.slice(0, filters.limit);
      }

      // Tri par nom
      products.sort((a, b) => a.name.localeCompare(b.name));

      return products;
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
      const sanityCategory = CATEGORY_MAPPING[category] || category;
      
      const relatedProducts = STATIC_PRODUCTS
        .filter(p => p.isActive && p.id !== productId && p.category === sanityCategory)
        .slice(0, 4)
        .sort((a, b) => a.name.localeCompare(b.name));

      return relatedProducts;
    } catch {
      return [];
    }
  }

  /**
   * Récupère les catégories de produits disponibles
   */
  static async getProductCategories(): Promise<ProductCategory[]> {
    try {
      const categories = Array.from(
        new Set(STATIC_PRODUCTS.filter(p => p.isActive).map(p => p.category))
      );
      
      // Convertir vers le format URL
      const urlCategories = categories
        .map(cat => REVERSE_CATEGORY_MAPPING[cat] || cat.toLowerCase().replace(/\s+/g, '-'))
        .filter(Boolean);

      return urlCategories as ProductCategory[];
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