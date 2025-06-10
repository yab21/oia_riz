import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { getProducts } from "@/lib/services/product-service";

export default async function NotFound() {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || "";

  // Récupérer quelques produits pour les suggestions
  let suggestedProducts = [];
  try {
    const products = await getProducts();
    suggestedProducts = products.slice(0, 3);
  } catch (error) {
    console.error("Erreur lors de la récupération des produits:", error);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-orange-50">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          {/* Icône 404 */}
          <div className="mb-8">
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-16 w-16 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </div>
          </div>

          {/* Titre et message */}
          <h1 className="mb-4 text-6xl font-bold text-gray-900">404</h1>
          <h2 className="mb-6 text-3xl font-semibold text-gray-800">
            Page non trouvée
          </h2>
          <p className="mb-8 text-lg text-gray-600">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
            {pathname && (
              <span className="mt-2 block text-sm text-gray-500">
                Chemin demandé : {pathname}
              </span>
            )}
          </p>

          {/* Boutons d'action */}
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/"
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
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Retour à l'accueil
            </Link>
            <Link
              href="/produits"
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
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              Voir nos produits
            </Link>
          </div>

          {/* Suggestions de produits */}
          {suggestedProducts.length > 0 && (
            <div className="rounded-lg bg-white p-8 shadow-md">
              <h3 className="mb-6 text-xl font-semibold text-gray-900">
                Découvrez nos produits populaires
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <h4 className="font-medium text-gray-900 group-hover:text-green-600">
                      {product.name}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                      {product.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
