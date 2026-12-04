const bar = "rounded-md bg-gray-200/70"

export function ProductDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading product"
      className="container mx-auto animate-pulse px-4 py-6"
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="h-80 rounded-2xl bg-gray-200/70 sm:h-[480px]" />
          <div className="mt-5 flex gap-2.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 w-20 rounded-xl bg-gray-200/70 sm:h-[100px] sm:w-[100px]"
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-[30px]">
          <div className="flex gap-2.5">
            <div className="h-[30px] w-[120px] rounded-full bg-gray-200/70" />
            <div className="h-[30px] w-[100px] rounded-full bg-gray-200/70" />
          </div>
          <div className={`${bar} mt-5 h-10 w-3/4`} />
          <div className={`${bar} mt-5 h-5 w-1/3`} />
          <div className={`${bar} mt-6 h-[50px] w-1/3`} />
          <div className={`${bar} mt-7 h-[120px] w-full`} />
          <div className="mt-7 grid grid-cols-2 gap-5">
            <div className="h-[70px] rounded-xl bg-gray-200/70" />
            <div className="h-[70px] rounded-xl bg-gray-200/70" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function SimilarProductsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading similar products"
      className="container mx-auto animate-pulse px-4 py-10"
    >
      <div className="mb-6 flex items-center justify-between">
        <div className={`${bar} h-10 w-60`} />
        <div className="flex gap-2.5">
          <div className="h-[50px] w-[50px] rounded-full bg-gray-200/70" />
          <div className="h-[50px] w-[50px] rounded-full bg-gray-200/70" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`overflow-hidden rounded-xl border border-gray-200 bg-white ${i > 1 ? "hidden md:block" : ""} ${i > 2 ? "md:hidden lg:block" : ""}`}
          >
            <div className="h-60 bg-gray-200/70" />
            <div className="space-y-2.5 p-5">
              <div className={`${bar} h-3.5 w-1/3`} />
              <div className={`${bar} h-5 w-full`} />
              <div className={`${bar} h-3.5 w-1/2`} />
              <div className="flex items-center justify-between pt-2">
                <div className={`${bar} h-6 w-1/3`} />
                <div className="h-[50px] w-[50px] rounded-full bg-gray-200/70" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
