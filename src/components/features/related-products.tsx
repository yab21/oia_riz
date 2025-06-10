import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Package } from "lucide-react";
import { Product } from "@/types/oia";

interface RelatedProductsProps {
  products: Product[];
  currentProductId?: string;
  className?: string;
}

export function RelatedProducts({
  products,
  currentProductId,
  className,
}: RelatedProductsProps) {
  // Filtrer le produit actuel et limiter à 4 produits
  const filteredProducts = products
    .filter(product => product.id !== currentProductId)
    .slice(0, 4);

  if (filteredProducts.length === 0) {
    return null;
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "riz-blanc":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "riz-parfume":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "riz-etuve":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "riz-complet":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "riz-bio":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatCategory = (category: string) => {
    return category
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="text-primary h-5 w-5" />
          Produits similaires
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map(product => {
            const primaryImage =
              product.images.find(img => img.isPrimary) || product.images[0];

            return (
              <div
                key={product.id}
                className="group overflow-hidden rounded-lg border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image du produit */}
                <div className="relative aspect-square overflow-hidden">
                  {primaryImage ? (
                    <Image
                      src={primaryImage.url}
                      alt={primaryImage.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-100">
                      <Package className="h-12 w-12 text-gray-400" />
                    </div>
                  )}

                  {/* Badge catégorie */}
                  <div className="absolute top-2 right-2">
                    <Badge
                      variant="outline"
                      className={getCategoryColor(product.category)}
                    >
                      {formatCategory(product.category)}
                    </Badge>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-4">
                  <h4 className="mb-2 line-clamp-2 text-sm font-semibold">
                    {product.name}
                  </h4>

                  <p className="text-muted-foreground mb-3 line-clamp-2 text-xs">
                    {product.description}
                  </p>

                  {/* Formats disponibles */}
                  {product.formats && product.formats.length > 0 && (
                    <div className="mb-3 flex flex-wrap gap-1">
                      {product.formats.slice(0, 2).map(format => (
                        <Badge
                          key={format.id}
                          variant="secondary"
                          className="text-xs"
                        >
                          {format.weight}
                          {format.unit}
                        </Badge>
                      ))}
                      {product.formats.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{product.formats.length - 2}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Bouton voir détails */}
                  <Link href={`/produits/${product.id}`}>
                    <Button
                      size="sm"
                      className="group-hover:bg-primary/90 w-full text-xs"
                    >
                      Voir détails
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lien vers tous les produits */}
        <div className="mt-6 text-center">
          <Link href="/produits">
            <Button variant="outline" className="group">
              Voir tous nos produits
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
