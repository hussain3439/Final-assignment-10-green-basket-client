import { Skeleton } from "@/components/ui/skeleton";

// This file shows automatically while any page is loading.
// Put it at app/loading.tsx and it works for the whole project.
export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10">
      {/* Page title and subtitle */}
      <div className="space-y-3">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}