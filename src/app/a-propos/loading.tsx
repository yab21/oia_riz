import { Card, CardContent } from "@/components/ui/card";

export default function AProposLoading() {
  return (
    <div className="min-h-screen bg-[#f1f1e5]">
      {/* Hero Section Skeleton */}
      <section className="bg-gradient-to-br from-[#648528] via-[#a6c96a] to-[#253e0c] py-16 text-[#f1f1e5]">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f1e5]/20 backdrop-blur-sm">
              <div className="h-8 w-8 animate-pulse rounded bg-[#f1f1e5]/50" />
            </div>
            <div className="mx-auto mb-4 h-12 w-96 animate-pulse rounded bg-[#f1f1e5]/30" />
            <div className="mx-auto h-6 w-2xl animate-pulse rounded bg-[#f1f1e5]/20" />
          </div>
        </div>
      </section>

      {/* Content Sections Skeleton */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 h-8 w-48 animate-pulse rounded bg-[#648528]/30" />
              <div className="space-y-4">
                <div className="h-4 w-full animate-pulse rounded bg-[#648528]/20" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-[#648528]/20" />
                <div className="h-4 w-full animate-pulse rounded bg-[#648528]/20" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-[#648528]/20" />
              </div>
            </div>
            <div className="h-96 animate-pulse rounded-lg bg-[#648528]/20" />
          </div>
        </div>
      </section>

      {/* Mission Section Skeleton */}
      <section className="bg-gradient-to-br from-[#a6c96a]/10 to-[#648528]/5 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="mx-auto mb-6 h-8 w-32 animate-pulse rounded bg-[#648528]/30" />
            <div className="mx-auto max-w-4xl">
              <Card className="border-0 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="h-6 w-full animate-pulse rounded bg-[#648528]/20" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Objectifs Section Skeleton */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mx-auto mb-4 h-8 w-32 animate-pulse rounded bg-[#648528]/30" />
            <div className="mx-auto h-4 w-64 animate-pulse rounded bg-[#648528]/20" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(5)].map((_, index) => (
              <Card
                key={index}
                className="border border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 animate-pulse rounded-full bg-[#648528]/30" />
                    <div className="h-4 w-full animate-pulse rounded bg-[#648528]/20" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engagements Section Skeleton */}
      <section className="bg-gradient-to-br from-[#a6c96a]/10 to-[#648528]/5 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mx-auto mb-4 h-8 w-32 animate-pulse rounded bg-[#648528]/30" />
            <div className="mx-auto h-4 w-64 animate-pulse rounded bg-[#648528]/20" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <Card
                key={index}
                className="border border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="mb-4 h-12 w-12 animate-pulse rounded-full bg-[#648528]/30" />
                  <div className="mb-3 h-5 w-32 animate-pulse rounded bg-[#648528]/30" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#648528]/20" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Section Skeleton */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <div className="mx-auto mb-4 h-8 w-40 animate-pulse rounded bg-[#648528]/30" />
            <div className="mx-auto h-4 w-64 animate-pulse rounded bg-[#648528]/20" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[...Array(2)].map((_, index) => (
              <Card
                key={index}
                className="border border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 animate-pulse rounded-full bg-[#648528]/30" />
                    <div className="flex-1">
                      <div className="mb-2 h-5 w-32 animate-pulse rounded bg-[#648528]/30" />
                      <div className="mb-4 h-4 w-full animate-pulse rounded bg-[#648528]/20" />
                      <div className="h-10 w-32 animate-pulse rounded bg-[#648528]/30" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
