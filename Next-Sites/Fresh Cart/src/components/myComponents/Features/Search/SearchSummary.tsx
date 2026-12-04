import { getSearchResult } from "@/lib/search/searchData"
import type { SearchFilters } from "@/lib/search/searchFilters"

export default async function SearchSummary({
  filters,
}: {
  filters: SearchFilters
}) {
  const result = await getSearchResult(filters)

  const text = !result.ok
    ? "Something went wrong while searching"
    : `We found ${result.total} ${result.total === 1 ? "product" : "products"} for you`

  return <p className="mt-1 text-sm text-gray-500">{text}</p>
}
