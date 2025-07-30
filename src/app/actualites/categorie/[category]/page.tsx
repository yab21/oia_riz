import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewsArticles } from "@/lib/services/news-service";
import { NewsCard } from "@/components/features/news-card";
import { FadeIn } from "@/components/ui/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  Search,
  Newspaper,
  Users,
  Lightbulb,
  Handshake,
} from "lucide-react";

// Generate static params for static export
export async function generateStaticParams() {
  return [
    { category: "actualites" },
    { category: "evenements" },
    { category: "partenariats" },
    { category: "innovations" },
    { category: "communaute" },
  ];
}
import Link from "next/link";
import { NewsCategory } from "@/types/oia";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

const ARTICLES_PER_PAGE = 12;

const CATEGORY_CONFIG: Record<
  NewsCategory,
  {
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    bgColor: string;
  }
> = {
  actualites: {
    title: "Actualités",
    description: "Les dernières nouvelles et informations d'OIA RIZ",
    icon: Newspaper,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  evenements: {
    title: "Événements",
    description: "Découvrez nos événements, salons et rencontres",
    icon: Calendar,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  partenariats: {
    title: "Partenariats",
    description: "Nos collaborations et alliances stratégiques",
    icon: Handshake,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  innovations: {
    title: "Innovations",
    description:
      "Les innovations et nouvelles technologies dans la filière riz",
    icon: Lightbulb,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
  communaute: {
    title: "Communauté",
    description: "Histoires et témoignages de notre communauté",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const categoryConfig = CATEGORY_CONFIG[category as NewsCategory];

  if (!categoryConfig) {
    return {
      title: "Catégorie non trouvée | OIA RIZ",
    };
  }

  return {
    title: `${categoryConfig.title} | OIA RIZ Actualités`,
    description: categoryConfig.description,
    openGraph: {
      title: `${categoryConfig.title} | OIA RIZ`,
      description: categoryConfig.description,
      type: "website",
    },
  };
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { category } = await params;

  const categoryConfig = CATEGORY_CONFIG[category as NewsCategory];

  if (!categoryConfig) {
    notFound();
  }

  // Récupérer les articles de cette catégorie (sans pagination pour l'export statique)
  const articles = await getNewsArticles({
    category: category as NewsCategory,
  });

  const total = articles.length;
  const IconComponent = categoryConfig.icon;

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

      {/* Category Header */}
      <section className={`relative py-16 ${categoryConfig.bgColor}`}>
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <FadeIn direction="up" delay={0.1}>
              <div className="text-center">
                <div className="mb-6 flex justify-center">
                  <div className={`rounded-full bg-white p-4 shadow-md`}>
                    <IconComponent
                      className={`h-12 w-12 ${categoryConfig.color}`}
                    />
                  </div>
                </div>
                <h1 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
                  {categoryConfig.title}
                </h1>
                <p className="mb-8 text-xl text-gray-600 md:text-2xl">
                  {categoryConfig.description}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {total}
                    </div>
                    <div className="text-sm text-gray-600">Articles</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">
                      {new Date().getFullYear()}
                    </div>
                    <div className="text-sm text-gray-600">Année</div>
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

          {/* Articles Grid */}
          {articles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {articles.map((article, index) => (
                  <FadeIn
                    key={article.id}
                    direction="up"
                    delay={0.1 * (index % 8)}
                  >
                    <NewsCard article={article} showExcerpt />
                  </FadeIn>
                ))}
              </div>

            </>
          ) : (
            <FadeIn direction="up" delay={0.3}>
              <Card className="border-0 shadow-md">
                <CardContent className="p-12 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="rounded-full bg-gray-100 p-4">
                      <Search className="h-8 w-8 text-gray-400" />
                    </div>
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">
                    Aucun article trouvé
                  </h3>
                  <p className="mb-4 text-gray-600">
                    {`Aucun article n'est disponible dans la catégorie ${categoryConfig.title} pour le moment.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Link href="/actualites">
                      <Button variant="outline">
                        Voir toutes les actualités
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          )}
        </div>
      </section>

      {/* Other Categories */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <FadeIn direction="up" delay={0.5}>
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900">
                Autres catégories
              </h2>
              <p className="text-gray-600">
                Explorez d'autres types d'actualités
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {Object.entries(CATEGORY_CONFIG)
                .filter(([key]) => key !== category)
                .map(([key, config], index) => {
                  const Icon = config.icon;
                  return (
                    <FadeIn key={key} direction="up" delay={0.1 * index}>
                      <Link href={`/actualites/categorie/${key}`}>
                        <Card className="border-0 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
                          <CardContent className="p-6 text-center">
                            <div className={`mb-4 flex justify-center`}>
                              <div
                                className={`rounded-full p-3 ${config.bgColor}`}
                              >
                                <Icon className={`h-6 w-6 ${config.color}`} />
                              </div>
                            </div>
                            <h3 className="mb-2 font-semibold text-gray-900">
                              {config.title}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {config.description}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    </FadeIn>
                  );
                })}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
