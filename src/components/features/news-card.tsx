"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight, Share2 } from "lucide-react";
import { NewsArticle } from "@/types/oia";
import { FadeIn } from "@/components/ui/fade-in";

interface NewsCardProps {
  article: NewsArticle;
  featured?: boolean;
  showExcerpt?: boolean;
  className?: string;
}

const CATEGORY_LABELS = {
  actualites: "Actualités",
  evenements: "Événements",
  partenariats: "Partenariats",
  innovations: "Innovations",
  communaute: "Communauté",
} as const;

// Couleurs OIA RIZ pour les catégories
const CATEGORY_COLORS = {
  actualites:
    "bg-[#f1f1e5] text-[#253e0c] hover:bg-[#f1f1e5]/80 border border-[#253e0c]/20",
  evenements:
    "bg-[#f1f1e5]/90 text-[#648528] hover:bg-[#f1f1e5] border border-[#648528]/20",
  partenariats:
    "bg-[#f1f1e5]/80 text-[#253e0c] hover:bg-[#f1f1e5] border border-[#253e0c]/20",
  innovations:
    "bg-[#f1f1e5]/90 text-[#648528] hover:bg-[#f1f1e5] border border-[#648528]/20",
  communaute:
    "bg-[#f1f1e5] text-[#253e0c] hover:bg-[#f1f1e5]/80 border border-[#253e0c]/20",
} as const;

export function NewsCard({
  article,
  featured = false,
  showExcerpt = true,
  className = "",
}: NewsCardProps) {
  const [imageError, setImageError] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: `/actualites/${article.slug}`,
        });
      } catch (error) {
        console.log("Partage annulé");
      }
    } else {
      // Fallback: copier l'URL
      const url = `${window.location.origin}/actualites/${article.slug}`;
      await navigator.clipboard.writeText(url);
      // TODO: Ajouter une notification toast
    }
  };

  return (
    <FadeIn direction="up" delay={0.1}>
      <Card
        className={`group overflow-hidden border-0 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:bg-[#f1f1e5] hover:shadow-2xl ${
          featured ? "md:flex md:flex-row" : ""
        } ${className}`}
      >
        {/* Image */}
        <div
          className={`relative overflow-hidden ${
            featured ? "md:w-1/2" : "w-full"
          }`}
        >
          <div className={`relative ${featured ? "h-64 md:h-full" : "h-48"}`}>
            {article.featuredImage && !imageError ? (
              <Image
                src={article.featuredImage}
                alt={article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#a6c96a] to-[#648528]">
                <div className="text-center text-[#f1f1e5]">
                  <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f1e5]/20 backdrop-blur-sm">
                    <span className="text-2xl font-bold text-[#f1f1e5]">
                      {article.title.charAt(0)}
                    </span>
                  </div>
                  <p className="text-sm font-medium">OIA RIZ</p>
                </div>
              </div>
            )}

            {/* Overlay avec catégorie */}
            <div className="absolute top-4 left-4">
              <Badge
                className={`${CATEGORY_COLORS[article.category]} font-medium shadow-md`}
              >
                {CATEGORY_LABELS[article.category]}
              </Badge>
            </div>

            {/* Bouton de partage */}
            <button
              onClick={handleShare}
              className="absolute top-4 right-4 rounded-full bg-[#f1f1e5]/90 p-2 opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 hover:scale-110 hover:bg-[#f1f1e5]"
              aria-label="Partager l'article"
            >
              <Share2 className="h-4 w-4 text-[#253e0c]" />
            </button>

            {/* Overlay décoratif */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#253e0c]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
          </div>
        </div>

        {/* Contenu */}
        <div className={`${featured ? "md:w-1/2" : "w-full"}`}>
          <CardHeader className="pb-3">
            <div className="mb-2 flex items-center gap-4 text-sm text-[#648528]">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time dateTime={article.publishedAt.toISOString()}>
                  {formatDate(article.publishedAt.toISOString())}
                </time>
              </div>
              {article.author && (
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{article.author.name}</span>
                </div>
              )}
            </div>

            <h3
              className={`leading-tight font-bold text-[#253e0c] transition-colors group-hover:text-[#648528] ${
                featured ? "text-xl md:text-2xl" : "text-lg"
              }`}
            >
              {article.title}
            </h3>
          </CardHeader>

          <CardContent className="pt-0">
            {showExcerpt && (
              <p
                className={`mb-4 line-clamp-3 text-[#253e0c]/80 ${
                  featured ? "text-base" : "text-sm"
                }`}
              >
                {article.excerpt}
              </p>
            )}

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-1">
                {article.tags.slice(0, 3).map(tag => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-[#648528]/30 text-xs text-[#648528] hover:bg-[#648528]/10"
                  >
                    {tag}
                  </Badge>
                ))}
                {article.tags.length > 3 && (
                  <Badge
                    variant="outline"
                    className="border-[#648528]/30 text-xs text-[#648528] hover:bg-[#648528]/10"
                  >
                    +{article.tags.length - 3}
                  </Badge>
                )}
              </div>
            )}

            <Link href={`/actualites/${article.slug}`}>
              <Button
                variant="ghost"
                className="group/btn h-auto p-0 font-medium text-[#648528] transition-colors duration-200 hover:text-[#253e0c]"
              >
                Lire la suite
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </Link>
          </CardContent>
        </div>
      </Card>
    </FadeIn>
  );
}
