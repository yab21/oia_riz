import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductImageGallery } from "@/components/features/product-image-gallery";
import { ProductInfo } from "@/components/features/product-info";
import { ProductNutrition } from "@/components/features/product-nutrition";
import { ProductCertifications } from "@/components/features/product-certifications";
import { ProductFormats } from "@/components/features/product-formats";
import { RelatedProducts } from "@/components/features/related-products";
import { ProductDownloads } from "@/components/features/product-downloads";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { getProduct, getRelatedProducts } from "@/lib/services/product-service";
import { Product } from "@/types/oia";

// Generate static params for static export
export async function generateStaticParams() {
  // Return static slugs pour le site statique
  return [
    { slug: 'riz-blanc-premium' },
    { slug: 'riz-parfume-jasmin' },
    { slug: 'riz-etuve-local' },
    { slug: 'riz-complet-bio' },
    { slug: 'riz-basmati-parfume' },
    { slug: 'riz-rouge-complet' },
  ];
}

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
      return {
        title: "Produit non trouvé | OIA RIZ",
        description: "Le produit demandé n'existe pas.",
      };
    }

    return {
      title: `${product.name} | OIA RIZ - Riz 100% Ivoirien`,
      description: product.description,
      keywords: [product.name, product.category, "riz ivoirien", "OIA RIZ"],
      openGraph: {
        title: `${product.name} | OIA RIZ`,
        description: product.description,
        type: "website",
        images: product.images
          .filter(img => img.isPrimary)
          .map(img => ({
            url: img.url,
            alt: img.alt,
          })),
      },
      alternates: {
        canonical: `/produits/${slug}`,
      },
    };
  } catch {
    return {
      title: "Erreur | OIA RIZ",
      description: "Une erreur est survenue lors du chargement du produit.",
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  let product: Product | null = null;
  let relatedProducts: Product[] = [];

  try {
    const { slug } = await params;
    product = await getProduct(slug);

    if (!product) {
      notFound();
    }

    // Charger les produits similaires
    relatedProducts = await getRelatedProducts(product.id, product.category);
  } catch {
    notFound();
  }

  const { slug } = await params;

  const breadcrumbItems = [
    { label: "Accueil", href: "/" },
    { label: "Produits", href: "/produits" },
    { label: product.name, href: `/produits/${slug}`, current: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      {/* Breadcrumb */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Product Details */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Image Gallery */}
            <div className="space-y-6">
              <Suspense
                fallback={
                  <div className="aspect-square animate-pulse rounded-lg bg-gray-200" />
                }
              >
                <ProductImageGallery
                  images={product.images}
                  productName={product.name}
                />
              </Suspense>
            </div>

            {/* Product Information */}
            <div className="space-y-8">
              <ProductInfo product={product} />

              {/* Product Formats */}
              <ProductFormats formats={product.formats} />

              {/* Certifications */}
              <ProductCertifications certifications={product.certifications} />

              {/* Downloads */}
              <ProductDownloads
                productId={product.id}
                productName={product.name}
              />
            </div>
          </div>

          {/* Nutritional Information */}
          <div className="mb-16">
            <ProductNutrition nutritionalInfo={product.nutritionalInfo} />
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mb-16">
              <Suspense
                fallback={
                  <div className="h-64 animate-pulse rounded-lg bg-white" />
                }
              >
                <RelatedProducts
                  products={relatedProducts}
                  currentProductId={product.id}
                />
              </Suspense>
            </div>
          )}
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.images
              .filter(img => img.isPrimary)
              .map(img => img.url),
            brand: {
              "@type": "Brand",
              name: "OIA RIZ",
            },
            category: product.category,
            offers: product.formats.map(format => ({
              "@type": "Offer",
              description: `${format.weight}${format.unit} - ${format.packaging}`,
              availability: "https://schema.org/InStock",
              seller: {
                "@type": "Organization",
                name: "OIA RIZ",
              },
            })),
            nutrition: {
              "@type": "NutritionInformation",
              calories: `${product.nutritionalInfo.caloriesPer100g} calories`,
              proteinContent: `${product.nutritionalInfo.protein}g`,
              carbohydrateContent: `${product.nutritionalInfo.carbohydrates}g`,
              fatContent: `${product.nutritionalInfo.fat}g`,
              fiberContent: `${product.nutritionalInfo.fiber}g`,
            },
          }),
        }}
      />
    </div>
  );
}
