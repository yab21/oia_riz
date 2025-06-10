import { ProductCardSkeleton } from "@/components/ui/loading-skeleton";
import { PageLayout } from "@/components/layout/page-layout";

export default function ProduitsLoading() {
  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Hero section skeleton */}
        <div className="space-y-4 text-center">
          <div className="bg-muted mx-auto h-12 w-2/3 animate-pulse rounded-md" />
          <div className="bg-muted mx-auto h-6 w-1/2 animate-pulse rounded-md" />
        </div>

        {/* Filtres skeleton */}
        <div className="flex flex-wrap justify-center gap-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div
              key={i}
              className="bg-muted h-8 w-20 animate-pulse rounded-full"
            />
          ))}
        </div>

        {/* Grille de produits skeleton */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
