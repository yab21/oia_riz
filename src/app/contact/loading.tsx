import { PageLayout } from "@/components/layout/page-layout";

export default function ContactLoading() {
  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Hero section skeleton */}
        <div className="space-y-4 text-center">
          <div className="bg-muted mx-auto h-12 w-1/3 animate-pulse rounded-md" />
          <div className="bg-muted mx-auto h-6 w-1/2 animate-pulse rounded-md" />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Formulaire skeleton */}
          <div className="space-y-6">
            <div className="bg-muted h-8 w-1/2 animate-pulse rounded-md" />

            <div className="space-y-4">
              {/* Champs du formulaire */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="bg-muted h-4 w-1/3 animate-pulse rounded-md" />
                  <div className="bg-muted h-10 animate-pulse rounded-md" />
                </div>
                <div className="space-y-2">
                  <div className="bg-muted h-4 w-1/3 animate-pulse rounded-md" />
                  <div className="bg-muted h-10 animate-pulse rounded-md" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="bg-muted h-4 w-1/4 animate-pulse rounded-md" />
                <div className="bg-muted h-10 animate-pulse rounded-md" />
              </div>

              <div className="space-y-2">
                <div className="bg-muted h-4 w-1/3 animate-pulse rounded-md" />
                <div className="bg-muted h-10 animate-pulse rounded-md" />
              </div>

              <div className="space-y-2">
                <div className="bg-muted h-4 w-1/4 animate-pulse rounded-md" />
                <div className="bg-muted h-32 animate-pulse rounded-md" />
              </div>

              <div className="bg-muted h-10 w-1/3 animate-pulse rounded-md" />
            </div>
          </div>

          {/* Informations de contact skeleton */}
          <div className="space-y-6">
            <div className="bg-muted h-8 w-1/2 animate-pulse rounded-md" />

            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="bg-muted h-6 w-6 animate-pulse rounded-md" />
                  <div className="flex-1 space-y-1">
                    <div className="bg-muted h-4 w-1/3 animate-pulse rounded-md" />
                    <div className="bg-muted h-4 w-2/3 animate-pulse rounded-md" />
                  </div>
                </div>
              ))}
            </div>

            {/* Carte skeleton */}
            <div className="space-y-2">
              <div className="bg-muted h-6 w-1/3 animate-pulse rounded-md" />
              <div className="bg-muted h-64 animate-pulse rounded-md" />
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
