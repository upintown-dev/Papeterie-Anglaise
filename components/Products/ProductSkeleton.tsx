export function ProductSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-[3/4] w-full bg-zinc-200 rounded-sm overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-200 animate-shimmer"
          style={{ backgroundSize: '200% 100%' }}
        />
      </div>

      {/* Text Skeletons */}
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex justify-between items-start">
          <div className="h-4 bg-zinc-200 rounded-sm w-2/3"></div>
          <div className="h-4 bg-zinc-200 rounded-sm w-12"></div>
        </div>
        <div className="h-3 bg-zinc-200 rounded-sm w-1/3"></div>
      </div>
    </div>
  );
}
