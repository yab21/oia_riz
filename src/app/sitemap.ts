import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/metadata";

export const dynamic = "force-static";

// Pour l'instant, nous utilisons des données statiques
// Plus tard, ces fonctions seront connectées à Sanity CMS
async function getProducts() {
  // TODO: Remplacer par un appel à Sanity pour récupérer les produits
  return [
    { slug: "riz-blanc-premium", lastModified: new Date("2024-01-15") },
    { slug: "riz-parfume-jasmin", lastModified: new Date("2024-01-10") },
    { slug: "riz-etuve-traditionnel", lastModified: new Date("2024-01-05") },
    { slug: "riz-complet-bio", lastModified: new Date("2024-01-01") },
  ];
}

async function getArticles() {
  // TODO: Remplacer par un appel à Sanity pour récupérer les articles
  return [
    { slug: "nouvelle-recolte-2024", lastModified: new Date("2024-01-20") },
    { slug: "certification-bio-obtenue", lastModified: new Date("2024-01-18") },
    { slug: "partenariat-cooperatives", lastModified: new Date("2024-01-15") },
  ];
}

async function getOrganizationMembers() {
  // TODO: Remplacer par un appel à Sanity pour récupérer les membres
  return [
    {
      slug: "president-conseil-administration",
      lastModified: new Date("2024-01-01"),
    },
    { slug: "directeur-general", lastModified: new Date("2024-01-01") },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const currentDate = new Date();

  // Pages statiques principales
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/organisation`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/produits`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/actualites`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/produits/comparer`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  // Pages de produits dynamiques
  const products = await getProducts();
  const productPages: MetadataRoute.Sitemap = products.map(product => ({
    url: `${baseUrl}/produits/${product.slug}`,
    lastModified: product.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Pages d'articles dynamiques
  const articles = await getArticles();
  const articlePages: MetadataRoute.Sitemap = articles.map(article => ({
    url: `${baseUrl}/actualites/${article.slug}`,
    lastModified: article.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Pages de membres de l'organisation (optionnel)
  const members = await getOrganizationMembers();
  const memberPages: MetadataRoute.Sitemap = members.map(member => ({
    url: `${baseUrl}/organisation/${member.slug}`,
    lastModified: member.lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  // Combiner toutes les pages
  return [...staticPages, ...productPages, ...articlePages, ...memberPages];
}

// Fonction pour générer des sitemaps multiples si nécessaire (pour de gros sites)
// export async function generateSitemaps() {
//   // Retourner un tableau d'IDs de sitemap si le site devient très grand
//   // Google limite à 50,000 URLs par sitemap
//   return [{ id: 0 }]
// }
