import { Suspense } from "react";
import Link from "next/link";
import { getRecentNewsArticles } from "@/lib/services/news-service";
import { NewsCard } from "@/components/features/news-card";
import { FadeIn } from "@/components/ui/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  ArrowRight,
  Newspaper,
  TrendingUp,
  Clock,
} from "lucide-react";

async function RecentNews() {
  const articles = await getRecentNewsArticles(3);

  if (articles.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-[#f1f1e5]/20 p-4">
            <Newspaper className="h-8 w-8 text-[#f1f1e5]" />
          </div>
        </div>
        <h3 className="font-heading mb-2 text-xl font-semibold text-[#f1f1e5]">
          Aucune actualité disponible
        </h3>
        <p className="font-body text-[#f1f1e5]/80">
          Les actualités seront bientôt disponibles.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <FadeIn key={article.id} direction="up" delay={0.1 * index}>
          <NewsCard article={article} showExcerpt className="h-full" />
        </FadeIn>
      ))}
    </div>
  );
}

function NewsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map(i => (
        <Card
          key={i}
          className="border-0 bg-[#f1f1e5]/10 shadow-md backdrop-blur-sm"
        >
          <CardContent className="p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-48 rounded-lg bg-[#f1f1e5]/20"></div>
              <div className="space-y-2">
                <div className="h-4 w-3/4 rounded bg-[#f1f1e5]/20"></div>
                <div className="h-4 w-1/2 rounded bg-[#f1f1e5]/20"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 rounded bg-[#f1f1e5]/20"></div>
                <div className="h-3 w-5/6 rounded bg-[#f1f1e5]/20"></div>
                <div className="h-3 w-4/6 rounded bg-[#f1f1e5]/20"></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="h-3 w-1/4 rounded bg-[#f1f1e5]/20"></div>
                <div className="h-3 w-1/4 rounded bg-[#f1f1e5]/20"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function NewsSection() {
  return (
    <section className="py-20 font-sans">
      <div className="container mx-auto px-4">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-[#f1f1e5]/20 p-4">
              <TrendingUp className="h-8 w-8 text-[#f1f1e5]" />
            </div>
          </div>
          <Badge className="mb-6 border border-[#f1f1e5]/30 bg-[#f1f1e5]/20 text-[#f1f1e5] hover:bg-[#f1f1e5]/30">
            <Calendar className="mr-2 h-4 w-4" />
            Actualités
          </Badge>
          <h2 className="font-heading mb-6 text-3xl font-bold text-[#f1f1e5] md:text-4xl">
            Dernières Nouvelles
          </h2>
          <p className="font-body mx-auto max-w-2xl text-lg text-[#f1f1e5]/90">
            Restez informé des dernières actualités de la filière riz
            ivoirienne, nos innovations et nos partenariats
          </p>
        </FadeIn>

        {/* News Grid */}
        <div className="mb-12">
          <Suspense fallback={<NewsSkeleton />}>
            <RecentNews />
          </Suspense>
        </div>

        {/* Call to Action */}
        <FadeIn delay={0.4} className="text-center">
          <div className="rounded-2xl border border-[#f1f1e5]/20 bg-[#f1f1e5]/10 p-8 shadow-2xl backdrop-blur-sm">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-[#f1f1e5]/20 p-3">
                <Newspaper className="h-6 w-6 text-[#f1f1e5]" />
              </div>
            </div>
            <h3 className="font-heading mb-4 text-xl font-semibold text-[#f1f1e5]">
              Découvrez toutes nos actualités
            </h3>
            <p className="font-body mb-6 text-[#f1f1e5]/80">
              Explorez l'ensemble de nos actualités, événements et innovations
              dans la filière riz ivoirienne
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="font-body bg-gradient-to-r from-[#f1f1e5] to-[#f1f1e5]/90 font-semibold text-[#253e0c] transition-all duration-300 hover:from-[#f1f1e5]/90 hover:to-[#f1f1e5]/80"
              >
                <Link href="/actualites">
                  Voir toutes les actualités
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-body border-[#f1f1e5] text-[#f1f1e5] transition-all duration-300 hover:bg-[#f1f1e5] hover:text-[#253e0c]"
              >
                <Link href="/actualites/categorie/evenements">
                  <Calendar className="mr-2 h-4 w-4" />
                  Nos événements
                </Link>
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Quick Categories */}
        <FadeIn delay={0.5} className="mt-12">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                name: "Innovations",
                href: "/actualites/categorie/innovations",
                icon: "💡",
                color:
                  "bg-[#f1f1e5]/10 hover:bg-[#f1f1e5]/20 text-[#f1f1e5] border border-[#f1f1e5]/20",
              },
              {
                name: "Partenariats",
                href: "/actualites/categorie/partenariats",
                icon: "🤝",
                color:
                  "bg-[#f1f1e5]/10 hover:bg-[#f1f1e5]/20 text-[#f1f1e5] border border-[#f1f1e5]/20",
              },
              {
                name: "Communauté",
                href: "/actualites/categorie/communaute",
                icon: "👥",
                color:
                  "bg-[#f1f1e5]/10 hover:bg-[#f1f1e5]/20 text-[#f1f1e5] border border-[#f1f1e5]/20",
              },
              {
                name: "Événements",
                href: "/actualites/categorie/evenements",
                icon: "📅",
                color:
                  "bg-[#f1f1e5]/10 hover:bg-[#f1f1e5]/20 text-[#f1f1e5] border border-[#f1f1e5]/20",
              },
            ].map((category, index) => (
              <FadeIn key={category.name} direction="up" delay={0.1 * index}>
                <Link href={category.href}>
                  <Card
                    className={`border-0 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-md ${category.color}`}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="mb-2 text-2xl">{category.icon}</div>
                      <div className="font-body text-sm font-medium">
                        {category.name}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
