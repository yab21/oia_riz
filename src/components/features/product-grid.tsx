// import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, ShoppingCart } from "lucide-react";
import { getProducts } from "@/lib/services/product-service";
import { ProductCategory } from "@/types/oia";
import { ProductService } from "@/lib/services/product-service";

interface ProductGridProps {
  category?: string;
  searchQuery?: string;
  limit?: number;
}

export async function ProductGrid({
  category,
  searchQuery,
  limit,
}: ProductGridProps) {
  const products = await getProducts({
    category: category as ProductCategory,
    search: searchQuery,
    limit,
  });

  if (products.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="mx-auto max-w-md">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
            <ShoppingCart className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="mb-2 text-xl font-semibold text-gray-900">
            Aucun produit trouvé
          </h3>
          <p className="mb-6 text-gray-600">
            {searchQuery
              ? `Aucun produit ne correspond à votre recherche "${searchQuery}"`
              : category
                ? `Aucun produit dans la catégorie "${category}"`
                : "Aucun produit disponible pour le moment"}
          </p>
          <Link href="/produits">
            <Button variant="outline">Voir tous les produits</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {searchQuery ? `Résultats pour "${searchQuery}"` : "Nos Produits"}
          </h2>
          <p className="mt-1 text-gray-600">
            {products.length} produit{products.length > 1 ? "s" : ""} trouvé
            {products.length > 1 ? "s" : ""}
            {category && ` dans la catégorie "${getCategoryLabel(category)}"`}
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description: string;
    category: string;
    slug?: string;
    images?: Array<{ url: string; alt: string }>;
    formats?: Array<{
      weight: number;
      unit: string;
      packaging: string;
      price?: number;
      currency?: string;
    }>;
  };
}

function ProductCard({ product }: ProductCardProps) {
  const primaryImage = product.images?.[0];
  const primaryFormat = product.formats?.[0];

  return (
    <Card className="group border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden rounded-t-lg bg-gray-100">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-100 to-orange-100">
              <div className="text-center">
                <ShoppingCart className="mx-auto mb-2 h-16 w-16 text-green-400" />
                <p className="text-sm text-gray-500">Image à venir</p>
              </div>
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <Badge
              variant="secondary"
              className="bg-white/90 text-green-700 hover:bg-white"
            >
              {getCategoryLabel(product.category)}
            </Badge>
          </div>

          {/* Quick View Button */}
          <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Link
              href={`/produits/${product.slug || ProductService.generateSlug(product.name)}`}
            >
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/90 hover:bg-white"
              >
                <Eye className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-green-600">
              {product.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-gray-600">
              {product.description}
            </p>
          </div>

          {/* Format Info */}
          {primaryFormat && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">
                {ProductService.formatWeight(
                  primaryFormat.weight,
                  primaryFormat.unit
                )}
              </span>
              <span className="font-medium text-green-600">
                {primaryFormat.packaging}
              </span>
            </div>
          )}

          {/* Price */}
          {primaryFormat?.price && (
            <div className="text-right">
              <span className="text-xl font-bold text-green-600">
                {ProductService.formatPrice(
                  primaryFormat.price,
                  primaryFormat.currency
                )}
              </span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Link
          href={`/produits/${product.slug || ProductService.generateSlug(product.name)}`}
          className="w-full"
        >
          <Button className="w-full bg-green-600 text-white hover:bg-green-700">
            Voir les détails
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

// Helper function to get category labels
function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    "riz-blanc": "Riz Blanc",
    "riz-parfume": "Riz Parfumé",
    "riz-etuve": "Riz Étuvé",
    "riz-complet": "Riz Complet",
    "riz-bio": "Riz Bio",
  };

  return labels[category] || category;
}
