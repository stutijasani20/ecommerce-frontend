export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-[#faf8f5]">
      {/* Header skeleton */}
      <div className="bg-[#1a365d] py-12">
        <div className="container mx-auto px-4 lg:px-8 space-y-3">
          <div className="h-3 w-28 bg-white/20 rounded animate-pulse" />
          <div className="h-8 w-48 bg-white/20 rounded animate-pulse" />
          <div className="h-3 w-36 bg-white/20 rounded animate-pulse" />
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8 space-y-6">
        {/* Search bar skeleton */}
        <div className="h-11 max-w-md bg-gray-200 rounded-xl animate-pulse" />

        {/* Category pills skeleton */}
        <div className="flex gap-2 flex-wrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-8 w-24 bg-gray-200 rounded-full animate-pulse" />
          ))}
        </div>

        {/* Product grid skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="h-44 bg-gray-100 animate-pulse" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-100 rounded animate-pulse" />
                <div className="h-3 w-2/3 bg-gray-100 rounded animate-pulse" />
                <div className="h-5 w-1/3 bg-gray-100 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
