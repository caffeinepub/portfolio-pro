export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero skeleton */}
      <div className="min-h-screen flex items-center justify-center relative">
        <div className="text-center space-y-6 px-4 max-w-4xl w-full">
          <div className="shimmer h-4 w-32 rounded-full mx-auto" />
          <div className="space-y-3">
            <div className="shimmer h-16 w-3/4 rounded-xl mx-auto" />
            <div className="shimmer h-16 w-1/2 rounded-xl mx-auto" />
          </div>
          <div className="shimmer h-6 w-2/3 rounded-lg mx-auto" />
          <div className="flex justify-center gap-4">
            <div className="shimmer h-12 w-36 rounded-full" />
            <div className="shimmer h-12 w-36 rounded-full" />
          </div>
        </div>
      </div>

      {/* About skeleton */}
      <div className="py-24 section-bg-alt">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center">
              <div className="shimmer w-80 h-80 rounded-3xl" />
            </div>
            <div className="space-y-4">
              <div className="shimmer h-3 w-24 rounded-full" />
              <div className="shimmer h-12 w-2/3 rounded-lg" />
              <div className="space-y-2">
                <div className="shimmer h-4 w-full rounded" />
                <div className="shimmer h-4 w-5/6 rounded" />
                <div className="shimmer h-4 w-4/6 rounded" />
              </div>
              <div className="flex gap-3 pt-4">
                <div className="shimmer h-11 w-40 rounded-full" />
                <div className="shimmer h-11 w-32 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills skeleton */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16 space-y-3">
            <div className="shimmer h-3 w-20 rounded-full mx-auto" />
            <div className="shimmer h-12 w-64 rounded-lg mx-auto" />
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-2xl p-6 space-y-4">
                <div className="shimmer h-5 w-24 rounded" />
                {[1, 2, 3].map((j) => (
                  <div key={j} className="space-y-1.5">
                    <div className="shimmer h-3 w-2/3 rounded" />
                    <div className="shimmer h-2 w-full rounded-full" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
