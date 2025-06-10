import { Metadata } from "next";
import { Suspense } from "react";
import {
  getNewsArticles,
  getNewsCategories,
} from "@/lib/services/news-service";
import { NewsCard } from "@/components/features/news-card";
import { NewsFilters } from "@/components/features/news-filters";
import { FadeIn } from "@/components/ui/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Filter, Search, ArrowRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import { NewsPagination } from "@/components/features/news-pagination";
import { pageMetadata } from "@/lib/seo/metadata";
import { NewsCategory } from "@/types/oia";

export const metadata: Metadata = pageMetadata.actualites;

interface NewsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    page?: string;
  }>;
}

const ARTICLES_PER_PAGE = 9;

// Fonction pour valider et convertir la catégorie
function validateCategory(
  category: string | undefined
): NewsCategory | undefined {
  if (!category) return undefined;

  const validCategories: NewsCategory[] = [
    "actualites",
    "evenements",
    "partenariats",
    "innovations",
    "communaute",
  ];

  return validCategories.includes(category as NewsCategory)
    ? (category as NewsCategory)
    : undefined;
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const { category, search, page = "1" } = await searchParams;
  const currentPage = parseInt(page, 10);
  const offset = (currentPage - 1) * ARTICLES_PER_PAGE;

  // Récupérer les articles avec filtres
  const { articles, total, hasMore } = await getNewsArticles({
    category: validateCategory(category) as any,
    search,
    limit: ARTICLES_PER_PAGE,
    offset,
  });

  // Récupérer les catégories pour les statistiques
  const categories = await getNewsCategories();

  const totalPages = Math.ceil(total / ARTICLES_PER_PAGE);

  // Statistiques pour l'affichage
  const stats = {
    totalArticles: total,
    thisMonth: Math.floor(total * 0.3), // Simulation
    categories: categories.length,
    avgReadTime: 4,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f1f1e5] to-[#f1f1e5]/80">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#648528] to-[#a6c96a] py-16 text-[#f1f1e5]">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <FadeIn direction="up" delay={0.1}>
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="rounded-full bg-[#f1f1e5]/10 p-4">
                    <Calendar className="h-12 w-12" />
                  </div>
                </div>
                <h1 className="mb-6 text-4xl font-bold md:text-5xl">
                  Actualités OIA RIZ
                </h1>
                <p className="mb-8 text-xl text-[#f1f1e5]/90 md:text-2xl">
                  Suivez les dernières nouvelles de la filière riz en Côte
                  d'Ivoire et découvrez nos innovations, partenariats et
                  événements
                </p>

                {/* Stats rapides */}
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div className="rounded-lg bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <div className="text-2xl font-bold">
                      {stats.totalArticles}
                    </div>
                    <div className="text-sm text-[#f1f1e5]/80">Articles</div>
                  </div>
                  <div className="rounded-lg bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <div className="text-2xl font-bold">{stats.thisMonth}</div>
                    <div className="text-sm text-[#f1f1e5]/80">Ce mois</div>
                  </div>
                  <div className="rounded-lg bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <div className="text-2xl font-bold">{stats.categories}</div>
                    <div className="text-sm text-[#f1f1e5]/80">Catégories</div>
                  </div>
                  <div className="rounded-lg bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <div className="text-2xl font-bold">
                      {stats.avgReadTime}min
                    </div>
                    <div className="text-sm text-[#f1f1e5]/80">
                      Lecture moy.
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Decorative wave */}
        <div className="absolute right-0 bottom-0 left-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="h-12 w-full fill-[#f1f1e5]"
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              opacity=".25"
            />
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              opacity=".5"
            />
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" />
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Sidebar - Filtres */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <Suspense
                  fallback={
                    <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="animate-pulse space-y-4">
                          <div className="h-4 w-3/4 rounded bg-[#648528]/20"></div>
                          <div className="h-4 w-1/2 rounded bg-[#648528]/20"></div>
                          <div className="h-4 w-2/3 rounded bg-[#648528]/20"></div>
                        </div>
                      </CardContent>
                    </Card>
                  }
                >
                  <NewsFilters
                    selectedCategory={validateCategory(category)}
                    searchQuery={search}
                  />
                </Suspense>
              </div>
            </div>

            {/* Content - Articles */}
            <div className="lg:col-span-3">
              {/* Résultats header */}
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-[#253e0c]">
                    {validateCategory(category)
                      ? `Catégorie: ${validateCategory(category)}`
                      : search
                        ? `Résultats pour "${search}"`
                        : "Toutes les actualités"}
                  </h2>
                  <p className="text-[#648528]">
                    {total} article{total > 1 ? "s" : ""} trouvé
                    {total > 1 ? "s" : ""}
                  </p>
                </div>

                {/* Indicateurs de tendance */}
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[#648528]" />
                  <Badge
                    variant="secondary"
                    className="border border-[#648528]/20 bg-[#a6c96a]/20 text-[#253e0c]"
                  >
                    Tendance
                  </Badge>
                </div>
              </div>

              {/* Articles Grid */}
              {articles.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {articles.map((article, index) => (
                      <FadeIn
                        key={article.id}
                        direction="up"
                        delay={0.1 * (index % 6)}
                      >
                        <NewsCard article={article} showExcerpt />
                      </FadeIn>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-12">
                      <Suspense
                        fallback={
                          <div className="flex justify-center">
                            <div className="animate-pulse">
                              <div className="h-10 w-64 rounded bg-[#648528]/20"></div>
                            </div>
                          </div>
                        }
                      >
                        <NewsPagination
                          currentPage={currentPage}
                          totalPages={totalPages}
                          searchParams={{
                            category: validateCategory(category),
                            search,
                          }}
                        />
                      </Suspense>
                    </div>
                  )}
                </>
              ) : (
                <FadeIn direction="up" delay={0.2}>
                  <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
                    <CardContent className="p-12 text-center">
                      <div className="mb-6 flex justify-center">
                        <div className="rounded-full bg-[#a6c96a]/20 p-6">
                          <Search className="h-12 w-12 text-[#648528]" />
                        </div>
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-[#253e0c]">
                        Aucun article trouvé
                      </h3>
                      <p className="mb-6 text-[#648528]">
                        {search || validateCategory(category)
                          ? "Essayez de modifier vos critères de recherche ou explorez d'autres catégories."
                          : "Il n'y a pas encore d'articles publiés. Revenez bientôt !"}
                      </p>
                      {(search || validateCategory(category)) && (
                        <Link
                          href="/actualites"
                          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#648528] to-[#a6c96a] px-4 py-2 text-[#f1f1e5] transition-all duration-300 hover:from-[#253e0c] hover:to-[#648528]"
                        >
                          <Search className="h-4 w-4" />
                          Voir tous les articles
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                </FadeIn>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
