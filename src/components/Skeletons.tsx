export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul aria-hidden className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <div className="skeleton aspect-square w-full" />
          <div className="skeleton mt-3 h-4 w-3/4" />
          <div className="skeleton mt-2 h-4 w-1/3" />
        </li>
      ))}
    </ul>
  );
}

export function OrdersSkeleton() {
  return (
    <div aria-hidden className="space-y-4">
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="rounded-lg border border-line bg-white p-5">
          <div className="skeleton h-5 w-40" />
          <div className="skeleton mt-4 h-4 w-full" />
          <div className="skeleton mt-2 h-4 w-2/3" />
        </div>
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div aria-hidden className="grid gap-8 md:grid-cols-2">
      <div className="skeleton aspect-square w-full" />
      <div>
        <div className="skeleton h-8 w-3/4" />
        <div className="skeleton mt-4 h-6 w-1/4" />
        <div className="skeleton mt-6 h-24 w-full" />
      </div>
    </div>
  );
}
