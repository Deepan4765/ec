export const Skeleton = ({ className = '', width = 'w-full', height = 'h-4' }) => {
  return (
    <div
      className={`${width} ${height} bg-slate-200 dark:bg-slate-800 rounded animate-pulse ${className}`}
    />
  )
}

export const SkeletonProductCard = () => {
  return (
    <div className="card p-4">
      <Skeleton width="w-full" height="h-48" className="mb-4 rounded-lg" />
      <Skeleton width="w-3/4" height="h-4" className="mb-2" />
      <Skeleton width="w-1/2" height="h-4" className="mb-4" />
      <Skeleton width="w-full" height="h-8" />
    </div>
  )
}
