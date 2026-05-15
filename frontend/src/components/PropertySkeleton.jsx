export default function PropertySkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex-shrink-0 animate-pulse">
      {/* IMAGE SKELETON */}
      <div className="h-56 md:h-64 bg-slate-200"></div>

      {/* CONTENT SKELETON */}
      <div className="p-5 space-y-4">
        {/* TITLE & LOCATION */}
        <div>
          <div className="h-5 bg-slate-200 rounded-lg w-3/4 mb-2"></div>
          <div className="h-4 bg-slate-200 rounded-lg w-1/2"></div>
        </div>

        {/* FACILITIES */}
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-pink-100 rounded-full"></div>
          <div className="h-6 w-16 bg-pink-100 rounded-full"></div>
          <div className="h-6 w-16 bg-pink-100 rounded-full"></div>
        </div>

        {/* PRICE */}
        <div className="flex justify-between items-center pt-2">
          <div>
            <div className="h-6 w-24 bg-slate-200 rounded-lg mb-1"></div>
            <div className="h-3 w-16 bg-slate-100 rounded-lg"></div>
          </div>
          <div className="h-8 w-20 bg-green-100 rounded-full"></div>
        </div>

        {/* BUTTON */}
        <div className="h-12 w-full bg-slate-200 rounded-xl mt-2"></div>
      </div>
    </div>
  );
}
