import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/services/product-service";
import { Product } from "@/types/oia";

export default async function ProductNotFound() {
  // Récupérer quelques produits pour les suggestions
  let suggestedProducts: Product[] = [];
  try {
    const products = await getProducts();
    suggestedProducts = products.slice(0, 4);
  } catch (error) {
    console.error("Erreur lors de la récupération des produits:", error);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          {/* Icône produit non trouvé */}
          <div className="mb-8">
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-orange-100">
              <svg
                className="h-16 w-16 text-orange-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
            </div>
          </div>

          {/* Titre et message */}
          <h1 className="mb-4 text-5xl font-bold text-gray-900">
            Produit non trouvé
          </h1>
          <h2 className="mb-6 text-2xl font-semibold text-gray-800">
            Ce produit n'existe pas ou n'est plus disponible
          </h2>
          <p className="mb-8 text-lg text-gray-600">
            Le produit que vous recherchez n'est pas disponible dans notre
            catalogue. Découvrez nos autres produits de riz 100% ivoirien de
            qualité supérieure.
          </p>

          {/* Boutons d'action */}
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/produits"
              className="inline-flex items-center justify-center rounded-md bg-green-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
            >
              <svg
                className="mr-2 h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              Voir tous nos produits
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md border border-green-600 px-6 py-3 text-base font-medium text-green-600 transition-colors hover:bg-green-50 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:outline-none"
            >
              <svg
                className="mr-2 h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Retour à l'accueil
            </Link>
          </div>

          {/* Suggestions de produits */}
          {suggestedProducts.length > 0 && (
            <div className="rounded-lg bg-white p-8 shadow-md">
              <h3 className="mb-6 text-xl font-semibold text-gray-900">
                Découvrez nos autres produits de riz
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {suggestedProducts.map(product => (
                  <Link
                    key={product.id}
                    href={`/produits/${product.slug || "riz-local"}`}
                    className="group rounded-lg border border-gray-200 p-4 transition-all hover:border-green-300 hover:shadow-md"
                  >
                    {product.images.length > 0 && (
                      <div className="relative mb-3 aspect-square overflow-hidden rounded-md">
                        <Image
                          src={product.images[0].url}
                          alt={product.images[0].alt || product.name}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                    )}
                    <h4 className="font-medium text-gray-900 group-hover:text-green-600">
                      {product.name}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                      {product.description}
                    </p>
                    <div className="mt-2">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                        {product.category
                          .replace("-", " ")
                          .replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Informations de contact */}
          <div className="mt-12 rounded-lg bg-green-50 p-6">
            <h4 className="mb-2 text-lg font-semibold text-green-900">
              Besoin d'aide ?
            </h4>
            <p className="text-green-700">
              Contactez notre équipe pour plus d'informations sur nos produits
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center text-green-600 hover:text-green-700"
            >
              Nous contacter
              <svg
                className="ml-1 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
