export default function SkeletonCard() {
  return (
    <div className="bg-dark-700 border border-dark-500 rounded-xl p-4 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-3 w-12 bg-dark-500 rounded" />
        <div className="h-3 w-24 bg-dark-500 rounded" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 space-y-2">
          <div className="h-6 w-6 bg-dark-500 rounded" />
          <div className="h-3 w-16 bg-dark-500 rounded" />
        </div>
        <div className="space-y-1 text-center">
          <div className="h-7 w-16 bg-dark-500 rounded" />
        </div>
        <div className="flex-1 space-y-2 flex flex-col items-end">
          <div className="h-6 w-6 bg-dark-500 rounded" />
          <div className="h-3 w-16 bg-dark-500 rounded" />
        </div>
      </div>
      <div className="mt-3 h-3 w-32 bg-dark-500 rounded" />
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
