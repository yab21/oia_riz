import { createClient, type QueryParams } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
  perspective: "published",
  stega: {
    enabled: process.env.NODE_ENV === "development",
    studioUrl: "/studio",
  },
});

// Client pour les requêtes avec token (pour le mode draft)
export const clientWithToken = (token: string) =>
  client.withConfig({
    token,
    useCdn: false,
    perspective: "drafts",
  });

// Fonction utilitaire pour les requêtes avec cache Next.js
export async function sanityFetch<const QueryString extends string>({
  query,
  params = {},
  revalidate = 60, // default revalidation time in seconds
  tags = [],
}: {
  query: QueryString;
  params?: QueryParams;
  revalidate?: number | false;
  tags?: string[];
}) {
  return client.fetch(query, params, {
    cache: "force-cache",
    next: {
      revalidate: tags.length ? false : revalidate, // for simple, time-based revalidation
      tags, // for tag-based revalidation
    },
  });
}

// Fonction pour tester la connexion Sanity
export async function testSanityConnection(): Promise<{
  success: boolean;
  message: string;
  projectInfo?: {
    projectId: string;
    dataset: string;
    apiVersion: string;
  };
}> {
  try {
    // Test simple query pour vérifier la connexion
    await client.fetch(`*[_type == "sanity.imageAsset"][0]`);

    // Récupérer les infos du projet
    const projectInfo = {
      projectId,
      dataset,
      apiVersion,
    };

    return {
      success: true,
      message: "Connexion Sanity établie avec succès",
      projectInfo,
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Erreur de connexion Sanity:", error);
    return {
      success: false,
      message: `Erreur de connexion: ${error instanceof Error ? error.message : "Erreur inconnue"}`,
    };
  }
}

// Fonction pour récupérer les statistiques du contenu
export async function getContentStats() {
  try {
    const stats = await client.fetch(`{
      "organizations": count(*[_type == "organization"]),
      "products": count(*[_type == "product"]),
      "activeProducts": count(*[_type == "product" && isActive == true]),
      "orgMembers": count(*[_type == "orgMember"]),
      "activeMembers": count(*[_type == "orgMember" && isActive == true]),
      "newsArticles": count(*[_type == "newsArticle"]),
      "publishedArticles": count(*[_type == "newsArticle" && isPublished == true])
    }`);

    return {
      success: true,
      stats,
    };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Erreur lors de la récupération des statistiques:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erreur inconnue",
    };
  }
}
