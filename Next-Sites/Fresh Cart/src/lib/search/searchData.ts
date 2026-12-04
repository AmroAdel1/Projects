import { cache } from "react"
import type { SearchFilters } from "./searchFilters"
import { getAllProductsCatalog } from "@/api/products/products.api"
import { runSearch } from "./searchEngine"

// pass the same `filters` object to every caller so it runs once per request
export const getSearchResult = cache(async (filters: SearchFilters) => {
  try {
    const all = await getAllProductsCatalog()
    return { ok: true as const, ...runSearch(all, filters) }
  } catch (error) {
    console.error(error)
    return { ok: false as const }
  }
})

// one cached lookup shared by the heading and the results.
