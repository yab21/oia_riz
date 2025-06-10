import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

export function ProductGridSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-2 h-8 w-48 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}

function ProductCardSkeleton() {
  return (
    <Card className="border-0 bg-white shadow-md">
      <CardHeader className="p-0">
        <div className="aspect-square animate-pulse rounded-t-lg bg-gray-200" />
      </CardHeader>

      <CardContent className="p-6">
        <div className="space-y-3">
          {/* Title */}
          <div className="h-6 w-3/4 animate-pulse rounded bg-gray-200" />

          {/* Description */}
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200" />
          </div>

          {/* Format Info */}
          <div className="flex items-center justify-between">
            <div className="h-4 w-16 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
          </div>

          {/* Price */}
          <div className="text-right">
            <div className="ml-auto h-6 w-24 animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <div className="h-10 w-full animate-pulse rounded bg-gray-200" />
      </CardFooter>
    </Card>
  );
}
