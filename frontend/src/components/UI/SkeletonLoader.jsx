/**
 * Reusable skeleton loaders that mimic the shape of real cards while API data loads.
 * All use Tailwind's animate-pulse for a smooth shimmer effect.
 */

/* ─── Role card skeleton (used in Internships.jsx) ──────────────────────── */
export function RoleCardSkeleton() {
  return (
    <div className="flex flex-col p-8 rounded-3xl bg-white border border-gray-100 animate-pulse">
      <div className="flex items-start gap-4 mb-5">
        <div className="w-12 h-12 rounded-2xl bg-gray-200 flex-shrink-0" />
        <div className="flex-grow space-y-2">
          <div className="h-4 bg-gray-200 rounded-lg w-3/4" />
          <div className="h-3 bg-gray-100 rounded-lg w-1/2" />
        </div>
        <div className="h-5 w-16 bg-gray-200 rounded-full flex-shrink-0" />
      </div>
      <div className="h-3 bg-gray-100 rounded mb-2 w-full" />
      <div className="h-3 bg-gray-100 rounded mb-2 w-5/6" />
      <div className="h-3 bg-gray-100 rounded mb-6 w-4/6" />
      <div className="flex flex-wrap gap-2 mb-6">
        {[80, 64, 72, 56, 80].map((w, i) => (
          <div key={i} className={`h-6 bg-gray-100 rounded-lg`} style={{ width: w }} />
        ))}
      </div>
      <div className="flex items-center justify-between pt-5 border-t border-gray-100">
        <div className="h-3 w-24 bg-gray-100 rounded" />
        <div className="h-4 w-14 bg-gray-200 rounded-lg" />
      </div>
    </div>
  )
}

/* ─── Initiative card skeleton (used in Initiatives.jsx) ────────────────── */
export function InitiativeCardSkeleton() {
  return (
    <div className="p-6 rounded-3xl bg-white border border-gray-100 animate-pulse space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div className="h-5 w-24 bg-gray-200 rounded-full" />
        <div className="h-5 w-16 bg-gray-100 rounded-full" />
      </div>
      <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
      <div className="h-3 bg-gray-100 rounded w-full" />
      <div className="h-3 bg-gray-100 rounded w-5/6" />
      <div className="h-3 bg-gray-100 rounded w-4/6" />
      <div className="h-8 bg-gray-100 rounded-xl w-1/2 mt-2" />
    </div>
  )
}

/* ─── Generic line skeleton (utility) ───────────────────────────────────── */
export function LineSkeleton({ lines = 3, className = '' }) {
  return (
    <div className={`animate-pulse space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-3 bg-gray-200 rounded"
          style={{ width: `${100 - i * 12}%` }}
        />
      ))}
    </div>
  )
}
