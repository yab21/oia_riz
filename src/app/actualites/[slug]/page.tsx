import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import {
  getNewsArticleBySlug,
  getRelatedNewsArticles,
} from "@/lib/services/news-service";

// Generate static params for static export
export async function generateStaticParams() {
  // Return static slugs pour le site statique
  return [
    { slug: 'nouvelle-recolte-riz-2024' },
    { slug: 'certification-bio-oia-riz' },
    { slug: 'partenariat-cooperatives-locales' },
    { slug: 'innovation-agriculture-durable' },
    { slug: 'exportation-riz-ivoirien' },
    { slug: 'formation-agriculteurs-partenaires' },
  ];
}
import { NewsCard } from "@/components/features/news-card";
import { ShareButtons } from "@/components/features/share-buttons";
import { FadeIn } from "@/components/ui/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, User, Clock, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";
import {
  createArticleMetadata,
  generateArticleSchema,
} from "@/lib/seo/metadata";

// Fonction utilitaire pour gérer les dates
function ensureISOString(date: string | Date | undefined | null): string {
  if (!date) {
    return new Date().toISOString(); // Fallback vers la date actuelle
  }
  if (typeof date === "string") {
    return date;
  }
  return date.toISOString();
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}


export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article non trouvé | OIA RIZ",
      description: "L'article demandé n'existe pas ou a été supprimé.",
    };
  }

  return createArticleMetadata({
    title: article.title,
    description: article.excerpt,
    image: article.featuredImage,
    publishedTime: ensureISOString(article.publishedAt),
    modifiedTime: ensureISOString(article.updatedAt),
    author: article.author.name,
    tags: article.tags || [],
  });
}

// Composants pour le contenu riche
const portableTextComponents = {
  types: {
    image: ({ value }: any) => {
      const imageUrl = value?.asset?.url;
      if (!imageUrl) return null;

      return (
        <div className="my-8">
          <Image
            src={imageUrl}
            alt={value.alt || ""}
            width={800}
            height={400}
            className="rounded-lg"
          />
          {value.caption && (
            <p className="mt-2 text-center text-sm text-gray-600">
              {value.caption}
            </p>
          )}
        </div>
      );
    },
  },
  block: {
    h2: ({ children }: any) => (
      <h2 className="mt-8 mb-4 text-2xl font-bold text-gray-900">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="mt-6 mb-3 text-xl font-semibold text-gray-900">
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p className="mb-4 leading-relaxed text-gray-700">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="my-6 border-l-4 border-green-500 bg-green-50 p-4 italic">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        className="text-green-600 underline hover:text-green-700"
        target={value.blank ? "_blank" : undefined}
        rel={value.blank ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    strong: ({ children }: any) => (
      <strong className="font-semibold">{children}</strong>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="mb-4 ml-6 list-disc space-y-2">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="text-gray-700">{children}</li>
    ),
    number: ({ children }: any) => (
      <li className="text-gray-700">{children}</li>
    ),
  },
};

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  // Récupérer les articles liés
  const relatedArticles = await getRelatedNewsArticles(
    article.id,
    article.category || null,
    article.tags || [],
    3
  );

  // Schema.org JSON-LD
  const articleSchema = generateArticleSchema({
    title: article.title,
    description: article.excerpt,
    image: article.featuredImage,
    publishedTime: ensureISOString(article.publishedAt),
    modifiedTime: ensureISOString(article.updatedAt),
    author: article.author.name,
  });

  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "https://oia-riz.ci"}/actualites/${slug}`;
  const shareText = `${article.title} - ${article.excerpt}`;

  const estimatedReadTime = Math.ceil(article.excerpt.length / 200); // Estimation basique

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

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

        {/* Article Header */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <FadeIn direction="up" delay={0.1}>
                <div className="mb-6 flex flex-wrap items-center gap-4">
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700"
                  >
                    {article.category}
                  </Badge>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={ensureISOString(article.publishedAt)}>
                        {formatDate(ensureISOString(article.publishedAt))}
                      </time>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {estimatedReadTime} min de lecture
                    </div>
                  </div>
                </div>

                <h1 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
                  {article.title}
                </h1>

                <p className="mb-8 text-xl leading-relaxed text-gray-600">
                  {article.excerpt}
                </p>

                {/* Author & Share */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    {article.author.avatar && (
                      <Image
                        src={article.author.avatar}
                        alt={article.author.name}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-gray-500" />
                        <span className="font-medium">
                          {article.author.name}
                        </span>
                      </div>
                      {article.author.role && (
                        <p className="text-sm text-gray-600">
                          {article.author.role}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Share Buttons */}
                  <ShareButtons shareUrl={shareUrl} shareText={shareText} />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        {article.featuredImage && (
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-4xl">
                <FadeIn direction="up" delay={0.2}>
                  <div className="overflow-hidden rounded-lg shadow-lg">
                    <Image
                      src={article.featuredImage}
                      alt={article.title}
                      width={1200}
                      height={600}
                      className="h-auto w-full object-cover"
                      priority
                    />
                  </div>
                </FadeIn>
              </div>
            </div>
          </section>
        )}

        {/* Article Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <FadeIn direction="up" delay={0.3}>
                <Card className="border-0 shadow-md">
                  <CardContent className="p-8">
                    <div className="prose prose-lg max-w-none">
                      {typeof article.content === "string" ? (
                        <div
                          dangerouslySetInnerHTML={{ __html: article.content }}
                        />
                      ) : (
                        <PortableText
                          value={article.content}
                          components={portableTextComponents}
                        />
                      )}
                    </div>

                    {/* Tags */}
                    {article.tags && article.tags.length > 0 && (
                      <div className="mt-8 border-t pt-8">
                        <div className="mb-4 flex items-center gap-2">
                          <Tag className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-700">
                            Mots-clés :
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {article.tags.map(tag => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="bg-white py-12">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-6xl">
                <FadeIn direction="up" delay={0.4}>
                  <div className="mb-8 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-gray-900">
                      Articles liés
                    </h2>
                    <p className="text-gray-600">
                      Découvrez d'autres actualités qui pourraient vous
                      intéresser
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {relatedArticles.map((relatedArticle, index) => (
                      <FadeIn
                        key={relatedArticle.id}
                        direction="up"
                        delay={0.1 * index}
                      >
                        <NewsCard article={relatedArticle} showExcerpt />
                      </FadeIn>
                    ))}
                  </div>

                  <div className="mt-8 text-center">
                    <Link href="/actualites">
                      <Button variant="outline" size="lg">
                        Voir toutes les actualités
                      </Button>
                    </Link>
                  </div>
                </FadeIn>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
