import { getSearchResult } from "@/lib/search/searchData"
import type { SearchFilters } from "@/lib/search/searchFilters"
import FiltersPanel, {
  type FilterState,
  type Option,
} from "./FilterPanel/FiltersPanel"

type Props = {
  filters: SearchFilters
  state: FilterState
  categories: Option[]
  brands: Option[]
}

export default async function SearchFacets({
  filters,
  state,
  categories,
  brands,
}: Props) {
  const result = await getSearchResult(filters)
  return (
    <FiltersPanel
      state={state}
      categories={categories}
      brands={brands}
      facets={result.ok ? result.facets : undefined}
    />
  )
}

// server wrapper that loads the counts without blocking the page.
