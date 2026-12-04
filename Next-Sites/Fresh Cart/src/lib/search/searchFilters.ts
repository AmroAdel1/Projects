import type { RawParams } from "./productFilters"

export const SEARCH_SORT_OPTIONS = [
  { value: "", label: "Relevance" },
  { value: "price", label: "Price: Low to High" },
  { value: "-price", label: "Price: High to Low" },
  { value: "-ratingsAverage", label: "Rating: High to Low" },
  { value: "title", label: "Name: A to Z" },
  { value: "-title", label: "Name: Z to A" },
] as const

export const PRICE_PRESETS = [
  { label: "Under 500", max: 500 },
  { label: "Under 1K", max: 1000 },
  { label: "Under 5K", max: 5000 },
  { label: "Under 10K", max: 10000 },
] as const

const SORT_VALUES: string[] = SEARCH_SORT_OPTIONS.map((o) => o.value).filter(
  Boolean
)

export type SearchFilters = {
  q: string
  page: number
  categories: string[]
  brands: string[]
  minPrice?: number
  maxPrice?: number
  sort?: string
  view: "grid" | "list"
}

type Raw = string | string[] | undefined

const first = (v: Raw) => (Array.isArray(v) ? v[0] : v)
const list = (v: Raw) => (Array.isArray(v) ? v : v ? [v] : [])
const ids = (v: Raw) => [...new Set(list(v))].slice(0, 20)

function toNumber(value?: string) {
  if (value === undefined || value === "") return undefined
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

// everything from the URL is untrusted: validate and whitelist it
export function parseSearchFilters(raw: RawParams): SearchFilters {
  const page = Number.parseInt(first(raw.page) ?? "1", 10)
  let minPrice = toNumber(first(raw.minPrice))
  let maxPrice = toNumber(first(raw.maxPrice))
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    const oldMinPrice = minPrice
    minPrice = maxPrice
    maxPrice = oldMinPrice
  }
  const sort = first(raw.sort)

  return {
    q: (first(raw.q) ?? "").trim().slice(0, 100),
    page: Number.isFinite(page) && page > 0 ? page : 1,
    categories: ids(raw.category),
    brands: ids(raw.brand),
    minPrice,
    maxPrice,
    sort: sort && SORT_VALUES.includes(sort) ? sort : undefined,
    view: first(raw.view) === "list" ? "list" : "grid",
  }
}

export function searchQuery(f: Partial<SearchFilters>): string {
  const q = new URLSearchParams()
  if (f.q) q.set("q", f.q)
  f.categories?.forEach((id) => q.append("category", id))
  f.brands?.forEach((id) => q.append("brand", id))
  if (f.minPrice !== undefined) q.set("minPrice", String(f.minPrice))
  if (f.maxPrice !== undefined) q.set("maxPrice", String(f.maxPrice))
  if (f.sort) q.set("sort", f.sort)
  if (f.view === "list") q.set("view", "list")
  return q.toString()
}

export function buildSearchUrl(f: Partial<SearchFilters>): string {
  const qs = [searchQuery(f), f.page && f.page > 1 ? `page=${f.page}` : ""]
    .filter(Boolean)
    .join("&")
  return qs ? `/search?${qs}` : "/search"
}
