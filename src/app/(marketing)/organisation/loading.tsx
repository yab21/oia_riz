import { OrgMemberSkeleton } from "@/components/ui/loading-skeleton";
import { PageLayout } from "@/components/layout/page-layout";

export default function OrganisationLoading() {
  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Hero section skeleton */}
        <div className="space-y-4 text-center">
          <div className="bg-muted mx-auto h-12 w-3/4 animate-pulse rounded-md" />
          <div className="bg-muted mx-auto h-6 w-1/2 animate-pulse rounded-md" />
        </div>

        {/* Organigramme skeleton */}
        <div className="space-y-6">
          <div className="bg-muted h-8 w-1/3 animate-pulse rounded-md" />

          {/* Président */}
          <div className="flex justify-center">
            <OrgMemberSkeleton />
          </div>

          {/* Bureau exécutif */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map(i => (
              <OrgMemberSkeleton key={i} />
            ))}
          </div>

          {/* Présidents régionaux */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map(i => (
              <OrgMemberSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
