import { createClient } from "next-sanity";
import { NewsArticle, NewsCategory } from "@/types/oia";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
  useCdn: process.env.NODE_ENV === "production",
  token: process.env.SANITY_API_READ_TOKEN,
});

export interface NewsFilters {
  category?: NewsCategory;
  search?: string;
  tags?: string[];
  limit?: number;
  offset?: number;
}

export interface NewsResponse {
  articles: NewsArticle[];
  total: number;
  hasMore: boolean;
}

// GROQ queries
const NEWS_FIELDS = `
  _id,
  title,
  slug,
  excerpt,
  content,
  "featuredImage": featuredImage.asset->url,
  author {
    name,
    role,
    "avatar": avatar.asset->url
  },
  category,
  tags,
  publishedAt,
  isPublished,
  seo,
  _updatedAt
`;

const PUBLISHED_FILTER = `isPublished == true && publishedAt <= now()`;

/**
 * Récupère les articles d'actualités avec filtres et pagination
 */
export async function getNewsArticles(
  filters: NewsFilters = {}
): Promise<NewsResponse> {
  const { category, search, tags, limit = 12, offset = 0 } = filters;

  // Construction des filtres GROQ
  let groqFilters = [PUBLISHED_FILTER];

  if (category) {
    groqFilters.push(`category == "${category}"`);
  }

  if (search) {
    groqFilters.push(
      `(title match "${search}*" || excerpt match "${search}*" || pt::text(content) match "${search}*")`
    );
  }

  if (tags && tags.length > 0) {
    const tagFilters = tags.map(tag => `"${tag}" in tags`).join(" || ");
    groqFilters.push(`(${tagFilters})`);
  }

  const filterString = groqFilters.join(" && ");

  // Requête pour les articles
  const articlesQuery = `*[_type == "newsArticle" && ${filterString}] | order(publishedAt desc) [${offset}...${offset + limit}] {
    ${NEWS_FIELDS}
  }`;

  // Requête pour le total
  const countQuery = `count(*[_type == "newsArticle" && ${filterString}])`;

  try {
    const [articles, total] = await Promise.all([
      client.fetch<NewsArticle[]>(articlesQuery),
      client.fetch<number>(countQuery),
    ]);

    return {
      articles,
      total,
      hasMore: offset + limit < total,
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des actualités:", error);
    throw new Error("Impossible de récupérer les actualités");
  }
}

/**
 * Récupère un article par son slug
 */
export async function getNewsArticleBySlug(
  slug: string
): Promise<NewsArticle | null> {
  const query = `*[_type == "newsArticle" && slug.current == "${slug}" && ${PUBLISHED_FILTER}][0] {
    ${NEWS_FIELDS}
  }`;

  try {
    const article = await client.fetch<NewsArticle | null>(query);
    return article;
  } catch (error) {
    console.error("Erreur lors de la récupération de l'article:", error);
    return null;
  }
}

/**
 * Récupère les articles récents pour la page d'accueil
 */
export async function getRecentNewsArticles(
  limit: number = 3
): Promise<NewsArticle[]> {
  const query = `*[_type == "newsArticle" && ${PUBLISHED_FILTER}] | order(publishedAt desc) [0...${limit}] {
    ${NEWS_FIELDS}
  }`;

  try {
    return await client.fetch<NewsArticle[]>(query);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des actualités récentes:",
      error
    );
    return [];
  }
}

/**
 * Récupère les articles liés par catégorie ou tags
 */
export async function getRelatedNewsArticles(
  currentArticleId: string,
  category?: NewsCategory | null,
  tags: string[] | null = [],
  limit: number = 3
): Promise<NewsArticle[]> {
  // Vérifications de sécurité
  if (!currentArticleId) {
    console.warn("getRelatedNewsArticles: currentArticleId is required");
    return [];
  }

  // Assurer que tags est un array valide
  const safeTags = Array.isArray(tags) ? tags : [];

  let relatedFilters = [PUBLISHED_FILTER, `_id != "${currentArticleId}"`];

  // Priorité aux articles de la même catégorie
  if (category) {
    relatedFilters.push(`category == "${category}"`);
  }

  // Ou articles avec des tags similaires
  if (safeTags.length > 0) {
    const tagFilters = safeTags.map(tag => `"${tag}" in tags`).join(" || ");
    relatedFilters = [
      PUBLISHED_FILTER,
      `_id != "${currentArticleId}"`,
      `(category == "${category || ""}" || (${tagFilters}))`,
    ];
  }

  const filterString = relatedFilters.join(" && ");

  const query = `*[_type == "newsArticle" && ${filterString}] | order(publishedAt desc) [0...${limit}] {
    ${NEWS_FIELDS}
  }`;

  try {
    const result = await client.fetch<NewsArticle[]>(query);
    return Array.isArray(result) ? result : [];
  } catch (error) {
    console.error("Erreur lors de la récupération des articles liés:", error);
    return [];
  }
}

/**
 * Récupère toutes les catégories utilisées
 */
export async function getNewsCategories(): Promise<
  { category: NewsCategory; count: number }[]
> {
  const query = `*[_type == "newsArticle" && ${PUBLISHED_FILTER}] {
    category
  } | {
    "category": category,
    "count": count(*)
  } | order(count desc)`;

  try {
    return await client.fetch(query);
  } catch (error) {
    console.error("Erreur lors de la récupération des catégories:", error);
    return [];
  }
}

/**
 * Récupère tous les tags utilisés
 */
export async function getNewsTags(): Promise<{ tag: string; count: number }[]> {
  const query = `*[_type == "newsArticle" && ${PUBLISHED_FILTER}] {
    tags
  } | {
    "tag": tags[],
    "count": count(*)
  } | order(count desc)`;

  try {
    return await client.fetch(query);
  } catch (error) {
    console.error("Erreur lors de la récupération des tags:", error);
    return [];
  }
}

/**
 * Recherche d'articles avec suggestions
 */
export async function searchNewsArticles(
  query: string,
  limit: number = 10
): Promise<NewsArticle[]> {
  if (!query.trim()) return [];

  const searchQuery = `*[_type == "newsArticle" && ${PUBLISHED_FILTER} && (
    title match "${query}*" || 
    excerpt match "${query}*" || 
    pt::text(content) match "${query}*" ||
    "${query}" in tags
  )] | order(publishedAt desc) [0...${limit}] {
    ${NEWS_FIELDS}
  }`;

  try {
    return await client.fetch<NewsArticle[]>(searchQuery);
  } catch (error) {
    console.error("Erreur lors de la recherche d'articles:", error);
    return [];
  }
}

/**
 * Récupère les slugs pour la génération statique
 */
export async function getNewsArticleSlugs(): Promise<{ slug: string }[]> {
  const query = `*[_type == "newsArticle" && ${PUBLISHED_FILTER}] {
    "slug": slug.current
  }`;

  try {
    return await client.fetch(query);
  } catch (error) {
    console.error("Erreur lors de la récupération des slugs:", error);
    return [];
  }
}
