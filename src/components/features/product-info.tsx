import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Star, Award, Leaf, Shield } from "lucide-react";
import { Product } from "@/types/oia";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "riz-bio":
        return <Leaf className="h-4 w-4" />;
      case "riz-parfume":
        return <Star className="h-4 w-4" />;
      default:
        return <Award className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "riz-bio":
        return "bg-green-100 text-green-700 border-green-200";
      case "riz-parfume":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "riz-etuve":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "riz-complet":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-blue-100 text-blue-700 border-blue-200";
    }
  };

  const getCategoryLabel = (category: string): string => {
    const labels: Record<string, string> = {
      "riz-blanc": "Riz Blanc",
      "riz-parfume": "Riz Parfumé",
      "riz-etuve": "Riz Étuvé",
      "riz-complet": "Riz Complet",
      "riz-bio": "Riz Bio",
    };

    return labels[category] || category;
  };

  return (
    <div className="space-y-6">
      {/* Product Header */}
      <div>
        <div className="mb-4 flex items-center gap-3">
          <Badge
            variant="outline"
            className={`${getCategoryColor(product.category)} flex items-center gap-1`}
          >
            {getCategoryIcon(product.category)}
            {getCategoryLabel(product.category)}
          </Badge>

          {product.certifications.length > 0 && (
            <Badge
              variant="outline"
              className="border-green-200 bg-green-50 text-green-700"
            >
              <Shield className="mr-1 h-3 w-3" />
              Certifié
            </Badge>
          )}
        </div>

        <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
          {product.name}
        </h1>

        <p className="text-lg leading-relaxed text-gray-600">
          {product.description}
        </p>
      </div>

      {/* Long Description */}
      {product.longDescription && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Description détaillée</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-gray max-w-none">
              <p className="leading-relaxed whitespace-pre-line text-gray-700">
                {product.longDescription}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Product Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Caractéristiques</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Category Details */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Type de riz</h4>
              <div className="flex items-center gap-2">
                {getCategoryIcon(product.category)}
                <span className="text-gray-700">
                  {getCategoryLabel(product.category)}
                </span>
              </div>

              {/* Category specific benefits */}
              <div className="text-sm text-gray-600">
                {product.category === "riz-bio" && (
                  <p>
                    Cultivé sans pesticides ni engrais chimiques, respectueux de
                    l&apos;environnement.
                  </p>
                )}
                {product.category === "riz-parfume" && (
                  <p>
                    Riz aromatique aux saveurs délicates et au parfum naturel.
                  </p>
                )}
                {product.category === "riz-etuve" && (
                  <p>
                    Précuit à la vapeur pour préserver les nutriments et
                    faciliter la cuisson.
                  </p>
                )}
                {product.category === "riz-complet" && (
                  <p>
                    Riz non décortiqué, riche en fibres et en nutriments
                    essentiels.
                  </p>
                )}
                {product.category === "riz-blanc" && (
                  <p>
                    Riz blanc traditionnel, grain long et parfumé, idéal pour
                    tous les plats.
                  </p>
                )}
              </div>
            </div>

            {/* Origin */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Origine</h4>
              <div className="flex items-center gap-2">
                <div className="h-4 w-6 rounded-sm border bg-gradient-to-r from-orange-500 via-white to-green-500" />
                <span className="text-gray-700">100% Côte d'Ivoire</span>
              </div>
              <p className="text-sm text-gray-600">
                Cultivé avec passion par nos producteurs locaux dans les
                meilleures régions rizicoles du pays.
              </p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Quality Indicators */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-lg bg-green-50 p-4 text-center">
              <Shield className="mx-auto mb-2 h-8 w-8 text-green-600" />
              <div className="text-sm font-medium text-green-700">Qualité</div>
              <div className="text-xs text-green-600">Premium</div>
            </div>

            <div className="rounded-lg bg-blue-50 p-4 text-center">
              <Leaf className="mx-auto mb-2 h-8 w-8 text-blue-600" />
              <div className="text-sm font-medium text-blue-700">Naturel</div>
              <div className="text-xs text-blue-600">100%</div>
            </div>

            <div className="rounded-lg bg-orange-50 p-4 text-center">
              <Award className="mx-auto mb-2 h-8 w-8 text-orange-600" />
              <div className="text-sm font-medium text-orange-700">Local</div>
              <div className="text-xs text-orange-600">Ivoirien</div>
            </div>

            <div className="rounded-lg bg-purple-50 p-4 text-center">
              <Star className="mx-auto mb-2 h-8 w-8 text-purple-600" />
              <div className="text-sm font-medium text-purple-700">Goût</div>
              <div className="text-xs text-purple-600">Authentique</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Metadata */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Référence produit:</span>
              <span className="ml-2 font-mono text-gray-700">
                {product.id.slice(-8).toUpperCase()}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Statut:</span>
              <span className="ml-2">
                <Badge
                  variant="outline"
                  className="border-green-200 bg-green-50 text-green-700"
                >
                  Disponible
                </Badge>
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
