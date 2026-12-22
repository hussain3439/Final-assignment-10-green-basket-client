import { Skeleton } from "@/components/ui/skeleton"

export default function ShopLoading() {
  return (
    <main className="min-h-screen bg-green-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Skeleton hero */}
      <section className="mb-8 max-w-4xl mx-auto space-y-4">
        <Skeleton className="h-20 w-3/4 rounded-full bg-green-200" />
        <Skeleton className="h-8 w-full rounded-md" />
        <Skeleton className="h-6 w-2/3 rounded-md" />
      </section>

      <div className="space-y-8">
        {/* Desktop: two-column layout */}
        <div className="hidden lg:flex gap-8">
          {/* Sidebar skeleton */}
          <div className="w-72 flex-shrink-0 space-y-6">
            <Skeleton className="h-20 w-full rounded-xl" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <Skeleton className="size-5 rounded-full" />
                  <Skeleton className="h-4 w-24 rounded-md" />
                </div>
              ))}
            </div>
            <Skeleton className="h-px w-full" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-1/3 rounded-md" />
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Skeleton className="size-4 rounded-full" />
                    <Skeleton className="h-4 w-40 rounded-md" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: toolbar + product grid skeletons */}
          <main className="flex-1 min-w-0 space-y-6">
            <div className="flex items-end gap-4">
              <Skeleton className="h-8 w-32 rounded-lg" />
              <Skeleton className="h-8 w-48 rounded-lg" />
              <Skeleton className="h-8 w-32 rounded-lg" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="flex flex-col gap-3">
                  <Skeleton className="h-48 w-full rounded-xl bg-green-200" />
                  <Skeleton className="h-5 w-3/4 rounded-md" />
                  <Skeleton className="h-4 w-1/2 rounded-md" />
                </div>
              ))}
            </div>
          </main>
        </div>

        {/* Mobile: stacked skeletons */}
        <div className="lg:hidden space-y-6">
          <div className="flex items-end gap-4">
            <Skeleton className="h-8 w-32 rounded-lg" />
            <Skeleton className="h-8 w-48 rounded-lg" />
            <Skeleton className="h-8 w-32 rounded-lg" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-20 w-full rounded-xl" />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                  <Skeleton className="size-5 rounded-full" />
                  <Skeleton className="h-4 w-24 rounded-md" />
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="h-48 w-full rounded-xl bg-green-200" />
                <Skeleton className="h-5 w-3/4 rounded-md" />
                <Skeleton className="h-4 w-1/2 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
