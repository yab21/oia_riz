import { Metadata } from "next";
import { Suspense } from "react";
import { ProductComparison } from "@/components/features/product-comparison";
import { ProductPDFGenerator } from "@/components/features/product-pdf-generator";
import { getProducts } from "@/lib/services/product-service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Scale, Download } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Comparer nos Produits | OIA RIZ - Riz 100% Ivoirien",
  description:
    "Comparez facilement nos différentes variétés de riz ivoirien : caractéristiques, valeurs nutritionnelles, formats et certifications.",
  keywords: [
    "comparaison riz",
    "riz ivoirien",
    "comparateur produits",
    "OIA RIZ",
    "nutrition riz",
  ],
  openGraph: {
    title: "Comparer nos Produits | OIA RIZ",
    description:
      "Outil de comparaison pour choisir le riz ivoirien qui vous convient",
    type: "website",
    images: ["/images/products/oia-riz-comparison.jpg"],
  },
};

interface ComparisonPageProps {
  searchParams: Promise<{
    products?: string; // IDs des produits séparés par des virgules
  }>;
}

export default async function ComparisonPage({
  searchParams,
}: ComparisonPageProps) {
  const { products: productIds } = await searchParams;

  // Récupérer tous les produits disponibles
  const allProducts = await getProducts({});

  // Si des produits sont pré-sélectionnés via l'URL
  const preSelectedProducts = productIds
    ? allProducts.filter(product => productIds.split(",").includes(product.id))
    : [];

  const handleDownloadComparison = async (selectedProducts: any[]) => {
    // Cette fonction sera gérée par le composant ProductPDFGenerator
    console.log("Téléchargement de la comparaison pour:", selectedProducts);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-700 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            {/* Navigation */}
            <div className="mb-6">
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 text-green-100 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour aux produits
              </Link>
            </div>

            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="rounded-full bg-white/10 p-4">
                  <Scale className="h-12 w-12" />
                </div>
              </div>
              <h1 className="mb-6 text-4xl font-bold md:text-5xl">
                Comparer nos Produits
              </h1>
              <p className="mb-8 text-xl text-green-100 md:text-2xl">
                Trouvez le riz ivoirien qui correspond parfaitement à vos
                besoins en comparant les caractéristiques, valeurs
                nutritionnelles et formats
              </p>
            </div>
          </div>
        </div>

        {/* Decorative wave */}
        <div className="absolute right-0 bottom-0 left-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="h-12 w-full fill-green-50"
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
          {/* Instructions */}
          <div className="mb-8">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-green-600" />
                  Comment utiliser l'outil de comparaison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="text-center">
                    <div className="mb-3 flex justify-center">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                        1
                      </Badge>
                    </div>
                    <h4 className="font-medium">Sélectionnez</h4>
                    <p className="text-sm text-gray-600">
                      Choisissez 2 à 3 produits à comparer
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="mb-3 flex justify-center">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                        2
                      </Badge>
                    </div>
                    <h4 className="font-medium">Comparez</h4>
                    <p className="text-sm text-gray-600">
                      Analysez les caractéristiques côte à côte
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="mb-3 flex justify-center">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                        3
                      </Badge>
                    </div>
                    <h4 className="font-medium">Téléchargez</h4>
                    <p className="text-sm text-gray-600">
                      Exportez la comparaison en PDF
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Comparison Tool */}
          <Suspense
            fallback={
              <div className="flex h-64 items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-green-200 border-t-green-600"></div>
                  <p className="text-gray-600">
                    Chargement de l'outil de comparaison...
                  </p>
                </div>
              </div>
            }
          >
            <ProductComparison
              products={allProducts}
              maxComparisons={3}
              onDownloadComparison={handleDownloadComparison}
            />
          </Suspense>

          {/* Additional Features */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-green-600" />
                  Fiches Produits Individuelles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-gray-600">
                  Téléchargez des fiches détaillées pour chaque produit avec
                  toutes les informations techniques et nutritionnelles.
                </p>
                <Link href="/produits">
                  <Button variant="outline" className="w-full">
                    Voir tous les produits
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-green-600" />
                  Aide au Choix
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-gray-600">
                  Besoin d'aide pour choisir ? Contactez nos experts qui vous
                  guideront vers le produit idéal selon vos besoins.
                </p>
                <Link href="/contact">
                  <Button variant="outline" className="w-full">
                    Contacter un expert
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
