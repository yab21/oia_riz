import { NewsCardSkeleton } from "@/components/ui/loading-skeleton";
import { PageLayout } from "@/components/layout/page-layout";

export default function ActualitesLoading() {
  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Hero section skeleton */}
        <div className="space-y-4 text-center">
          <div className="bg-muted mx-auto h-12 w-1/2 animate-pulse rounded-md" />
          <div className="bg-muted mx-auto h-6 w-2/3 animate-pulse rounded-md" />
        </div>

        {/* Filtres et recherche skeleton */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map(i => (
              <div
                key={i}
                className="bg-muted h-8 w-24 animate-pulse rounded-full"
              />
            ))}
          </div>
          <div className="bg-muted h-10 w-64 animate-pulse rounded-md" />
        </div>

        {/* Article principal skeleton */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg border">
              <div className="bg-muted h-64 animate-pulse rounded-t-lg" />
              <div className="space-y-4 p-6">
                <div className="bg-muted h-6 w-20 animate-pulse rounded-full" />
                <div className="bg-muted h-8 animate-pulse rounded-md" />
                <div className="space-y-2">
                  <div className="bg-muted h-4 animate-pulse rounded-md" />
                  <div className="bg-muted h-4 w-3/4 animate-pulse rounded-md" />
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-muted h-8 w-8 animate-pulse rounded-full" />
                  <div className="space-y-1">
                    <div className="bg-muted h-3 w-20 animate-pulse rounded-md" />
                    <div className="bg-muted h-3 w-16 animate-pulse rounded-md" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grille d'articles skeleton */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <NewsCardSkeleton key={i} />
          ))}
        </div>

        {/* Pagination skeleton */}
        <div className="flex justify-center space-x-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div
              key={i}
              className="bg-muted h-10 w-10 animate-pulse rounded-md"
            />
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
