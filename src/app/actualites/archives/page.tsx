import { Metadata } from "next";
import Link from "next/link";
import { getNewsArticles } from "@/lib/services/news-service";
import { NewsCard } from "@/components/features/news-card";
import { FadeIn } from "@/components/ui/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  Archive,
  ChevronDown,
  ChevronRight,
  Clock,
} from "lucide-react";
import { NewsArticle } from "@/types/oia";

export const metadata: Metadata = {
  title: "Archives | OIA RIZ Actualités",
  description:
    "Explorez nos archives d'actualités organisées par année et mois. Retrouvez facilement les nouvelles passées d'OIA RIZ.",
  keywords: [
    "archives actualités",
    "historique OIA RIZ",
    "actualités passées",
    "chronologie",
  ],
  openGraph: {
    title: "Archives | OIA RIZ Actualités",
    description: "Archives complètes des actualités OIA RIZ",
    type: "website",
  },
};

interface ArchivePageProps {
  searchParams: Promise<{
    year?: string;
    month?: string;
  }>;
}

// Fonction pour organiser les articles par année et mois
function organizeArticlesByDate(articles: NewsArticle[]) {
  const organized: Record<string, Record<string, NewsArticle[]>> = {};

  articles.forEach(article => {
    const date = new Date(article.publishedAt);
    const year = date.getFullYear().toString();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");

    if (!organized[year]) {
      organized[year] = {};
    }
    if (!organized[year][month]) {
      organized[year][month] = [];
    }
    organized[year][month].push(article);
  });

  return organized;
}

// Fonction pour obtenir le nom du mois en français
function getMonthName(month: string): string {
  const months = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];
  return months[parseInt(month, 10) - 1] || month;
}

export default async function ArchivesPage({ searchParams }: ArchivePageProps) {
  const { year, month } = await searchParams;

  // Récupérer tous les articles pour les organiser
  const { articles } = await getNewsArticles({ limit: 1000 });
  const organizedArticles = organizeArticlesByDate(articles);

  // Si une année et un mois sont sélectionnés, filtrer les articles
  const filteredArticles =
    year && month ? organizedArticles[year]?.[month] || [] : [];

  const years = Object.keys(organizedArticles).sort(
    (a, b) => parseInt(b) - parseInt(a)
  );
  const currentYear = year || years[0];
  const months = currentYear
    ? Object.keys(organizedArticles[currentYear] || {}).sort(
        (a, b) => parseInt(b) - parseInt(a)
      )
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      {/* Navigation */}
      <section className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-green-600 transition-colors hover:text-green-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux actualités
          </Link>
        </div>
      </section>

      {/* Header */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-700 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <FadeIn direction="up" delay={0.1}>
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className="rounded-full bg-white/10 p-4">
                    <Archive className="h-12 w-12" />
                  </div>
                </div>
                <h1 className="mb-6 text-4xl font-bold md:text-5xl">
                  Archives des Actualités
                </h1>
                <p className="mb-8 text-xl text-blue-100 md:text-2xl">
                  Explorez notre historique d'actualités organisé par date
                </p>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{articles.length}</div>
                    <div className="text-sm text-blue-100">
                      Articles au total
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{years.length}</div>
                    <div className="text-sm text-blue-100">
                      Années d'archives
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {Object.values(organizedArticles).reduce(
                        (total, yearData) =>
                          total + Object.keys(yearData).length,
                        0
                      )}
                    </div>
                    <div className="text-sm text-blue-100">Mois d'activité</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Sidebar - Navigation par date */}
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      Navigation par date
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {years.map(yearKey => {
                        const yearMonths = Object.keys(
                          organizedArticles[yearKey]
                        ).sort((a, b) => parseInt(b) - parseInt(a));
                        const isCurrentYear = yearKey === currentYear;

                        return (
                          <div key={yearKey} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-gray-900">
                                {yearKey}
                              </h3>
                              <Badge variant="outline" className="text-xs">
                                {Object.values(
                                  organizedArticles[yearKey]
                                ).reduce(
                                  (total, monthArticles) =>
                                    total + monthArticles.length,
                                  0
                                )}{" "}
                                articles
                              </Badge>
                            </div>

                            <div className="space-y-1">
                              {yearMonths.map(monthKey => {
                                const monthArticles =
                                  organizedArticles[yearKey][monthKey];
                                const isSelected =
                                  year === yearKey && month === monthKey;

                                return (
                                  <Link
                                    key={`${yearKey}-${monthKey}`}
                                    href={`/actualites/archives?year=${yearKey}&month=${monthKey}`}
                                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                      isSelected
                                        ? "bg-blue-100 font-medium text-blue-700"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <span>{getMonthName(monthKey)}</span>
                                      <span className="text-xs text-gray-500">
                                        {monthArticles.length}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {year && month ? (
                // Affichage des articles pour un mois spécifique
                <>
                  <FadeIn direction="up" delay={0.2}>
                    <div className="mb-8">
                      <h2 className="mb-4 text-2xl font-bold text-gray-900">
                        {getMonthName(month)} {year}
                      </h2>
                      <p className="text-gray-600">
                        {filteredArticles.length} article
                        {filteredArticles.length > 1 ? "s" : ""} publié
                        {filteredArticles.length > 1 ? "s" : ""} ce mois-ci
                      </p>
                    </div>
                  </FadeIn>

                  {filteredArticles.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {filteredArticles.map((article, index) => (
                        <FadeIn
                          key={article.id}
                          direction="up"
                          delay={0.1 * (index % 4)}
                        >
                          <NewsCard article={article} showExcerpt />
                        </FadeIn>
                      ))}
                    </div>
                  ) : (
                    <FadeIn direction="up" delay={0.3}>
                      <Card className="border-0 shadow-md">
                        <CardContent className="p-12 text-center">
                          <div className="mb-4 flex justify-center">
                            <div className="rounded-full bg-gray-100 p-4">
                              <Calendar className="h-8 w-8 text-gray-400" />
                            </div>
                          </div>
                          <h3 className="mb-2 text-xl font-semibold">
                            Aucun article trouvé
                          </h3>
                          <p className="mb-4 text-gray-600">
                            Aucun article n'a été publié en{" "}
                            {getMonthName(month)} {year}.
                          </p>
                          <Link href="/actualites/archives">
                            <Button variant="outline">
                              Voir toutes les archives
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    </FadeIn>
                  )}
                </>
              ) : (
                // Vue d'ensemble des archives
                <>
                  <FadeIn direction="up" delay={0.2}>
                    <div className="mb-8">
                      <h2 className="mb-4 text-2xl font-bold text-gray-900">
                        Vue d'ensemble des archives
                      </h2>
                      <p className="text-gray-600">
                        Sélectionnez une période dans la navigation pour
                        explorer nos actualités
                      </p>
                    </div>
                  </FadeIn>

                  <div className="space-y-8">
                    {years.slice(0, 3).map((yearKey, yearIndex) => (
                      <FadeIn
                        key={yearKey}
                        direction="up"
                        delay={0.1 * yearIndex}
                      >
                        <Card className="border-0 shadow-md">
                          <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                              <span>{yearKey}</span>
                              <Badge variant="outline">
                                {Object.values(
                                  organizedArticles[yearKey]
                                ).reduce(
                                  (total, monthArticles) =>
                                    total + monthArticles.length,
                                  0
                                )}{" "}
                                articles
                              </Badge>
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                              {Object.keys(organizedArticles[yearKey])
                                .sort((a, b) => parseInt(b) - parseInt(a))
                                .map(monthKey => {
                                  const monthArticles =
                                    organizedArticles[yearKey][monthKey];
                                  return (
                                    <Link
                                      key={`${yearKey}-${monthKey}`}
                                      href={`/actualites/archives?year=${yearKey}&month=${monthKey}`}
                                      className="rounded-lg border border-gray-200 p-3 text-center transition-all hover:border-blue-300 hover:bg-blue-50"
                                    >
                                      <div className="text-sm font-medium text-gray-900">
                                        {getMonthName(monthKey)}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        {monthArticles.length} article
                                        {monthArticles.length > 1 ? "s" : ""}
                                      </div>
                                    </Link>
                                  );
                                })}
                            </div>
                          </CardContent>
                        </Card>
                      </FadeIn>
                    ))}
                  </div>

                  {years.length > 3 && (
                    <FadeIn direction="up" delay={0.4}>
                      <div className="mt-8 text-center">
                        <p className="mb-4 text-gray-600">
                          Et {years.length - 3} année
                          {years.length - 3 > 1 ? "s" : ""} supplémentaire
                          {years.length - 3 > 1 ? "s" : ""} d'archives
                        </p>
                        <Button variant="outline">
                          <Clock className="mr-2 h-4 w-4" />
                          Voir toutes les années
                        </Button>
                      </div>
                    </FadeIn>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
