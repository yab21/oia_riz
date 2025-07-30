import { NewsArticle, NewsCategory } from "@/types/oia";
import { STATIC_NEWS } from "@/data/news";

/**
 * Service de gestion des actualités avec données statiques
 */
export class NewsService {
  /**
   * Récupère un article par son slug
   */
  static async getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
    try {
      const article = STATIC_NEWS.find(article => article.slug === slug && article.isPublished);
      return article || null;
    } catch {
      return null;
    }
  }

  /**
   * Récupère tous les articles publiés
   */
  static async getNewsArticles(filters?: {
    category?: NewsCategory;
    search?: string;
    tags?: string[];
    limit?: number;
    offset?: number;
    featured?: boolean;
  }): Promise<NewsArticle[]> {
    try {
      let articles = STATIC_NEWS.filter(article => article.isPublished);

      // Filtrage par catégorie
      if (filters?.category) {
        articles = articles.filter(article => article.category === filters.category);
      }

      // Filtrage par recherche
      if (filters?.search) {
        const searchTerm = filters.search.toLowerCase();
        articles = articles.filter(article => 
          article.title.toLowerCase().includes(searchTerm) ||
          article.excerpt.toLowerCase().includes(searchTerm) ||
          article.content.toLowerCase().includes(searchTerm)
        );
      }

      // Filtrage par tags
      if (filters?.tags && filters.tags.length > 0) {
        articles = articles.filter(article => 
          filters.tags!.some(tag => article.tags?.includes(tag))
        );
      }

      // Filtrage par articles mis en avant
      if (filters?.featured !== undefined) {
        articles = articles.filter(article => article.isFeatured === filters.featured);
      }

      // Tri par date de publication (plus récent en premier)
      articles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

      // Pagination
      if (filters?.offset) {
        articles = articles.slice(filters.offset);
      }

      if (filters?.limit) {
        articles = articles.slice(0, filters.limit);
      }

      return articles;
    } catch {
      return [];
    }
  }

  /**
   * Récupère les articles récents
   */
  static async getRecentNewsArticles(limit: number = 5): Promise<NewsArticle[]> {
    return this.getNewsArticles({ limit });
  }

  /**
   * Récupère les articles liés
   */
  static async getRelatedNewsArticles(
    articleId: string,
    category?: string | null,
    tags?: string[],
    limit: number = 3
  ): Promise<NewsArticle[]> {
    try {
      let relatedArticles = STATIC_NEWS.filter(
        article => article.isPublished && article.id !== articleId
      );

      // Prioriser par catégorie
      if (category) {
        const categoryArticles = relatedArticles.filter(
          article => article.category === category
        );
        const otherArticles = relatedArticles.filter(
          article => article.category !== category
        );
        relatedArticles = [...categoryArticles, ...otherArticles];
      }

      // Prioriser par tags communs
      if (tags && tags.length > 0) {
        relatedArticles.sort((a, b) => {
          const commonTagsA = a.tags?.filter(tag => tags.includes(tag)).length || 0;
          const commonTagsB = b.tags?.filter(tag => tags.includes(tag)).length || 0;
          return commonTagsB - commonTagsA;
        });
      }

      return relatedArticles.slice(0, limit);
    } catch {
      return [];
    }
  }

  /**
   * Récupère les catégories d'actualités disponibles
   */
  static async getNewsCategories(): Promise<NewsCategory[]> {
    try {
      const categories = Array.from(
        new Set(STATIC_NEWS.filter(article => article.isPublished).map(article => article.category))
      );
      return categories as NewsCategory[];
    } catch {
      return [];
    }
  }

  /**
   * Récupère tous les tags disponibles
   */
  static async getNewsTags(): Promise<string[]> {
    try {
      const allTags = STATIC_NEWS
        .filter(article => article.isPublished)
        .flatMap(article => article.tags || []);
      
      return Array.from(new Set(allTags)).sort();
    } catch {
      return [];
    }
  }

  /**
   * Recherche d'articles
   */
  static async searchNewsArticles(
    query: string,
    filters?: {
      category?: NewsCategory;
      tags?: string[];
      limit?: number;
    }
  ): Promise<NewsArticle[]> {
    return this.getNewsArticles({
      search: query,
      ...filters,
    });
  }

  /**
   * Récupère les slugs des articles pour generateStaticParams
   */
  static async getNewsArticleSlugs(): Promise<string[]> {
    try {
      return STATIC_NEWS
        .filter(article => article.isPublished)
        .map(article => article.slug);
    } catch {
      return [];
    }
  }

  /**
   * Génère un slug à partir du titre
   */
  static generateSlug(title: string): string {
    return title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
      .replace(/[^a-z0-9\s-]/g, "") // Supprime les caractères spéciaux
      .replace(/\s+/g, "-") // Remplace les espaces par des tirets
      .replace(/-+/g, "-") // Supprime les tirets multiples
      .trim();
  }

  /**
   * Formate la date d'un article
   */
  static formatDate(date: Date, locale: string = "fr-FR"): string {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }

  /**
   * Calcule le temps de lecture estimé
   */
  static calculateReadingTime(content: string): number {
    // Estimation basée sur 200 mots par minute
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  }
}

// Fonctions utilitaires pour les composants
export const getNewsArticleBySlug = NewsService.getNewsArticleBySlug;
export const getNewsArticles = NewsService.getNewsArticles;
export const getRecentNewsArticles = NewsService.getRecentNewsArticles;
export const getRelatedNewsArticles = NewsService.getRelatedNewsArticles;
export const getNewsCategories = NewsService.getNewsCategories;
export const getNewsTags = NewsService.getNewsTags;
export const searchNewsArticles = NewsService.searchNewsArticles;
export const getNewsArticleSlugs = NewsService.getNewsArticleSlugs;