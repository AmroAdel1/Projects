export const SORT_OPTIONS = [
  { value: "", label: "Relevance" },
  { value: "price", label: "Price: low to high" },
  { value: "-price", label: "Price: high to low" },
  { value: "-ratingsAverage", label: "Top rated" },
  { value: "-createdAt", label: "Newest" },
] as const

export type ProductFilters = {
  page: number
  category?: string
  subcategory?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  sort?: string
}

export type RawParams = Record<string, string | string[] | undefined>

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value

function toNumber(value?: string) {
  if (!value) return undefined
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

// everything from the URL is untrusted: validate and whitelist it
export function parseFilters(raw: RawParams): ProductFilters {
  const page = Number.parseInt(first(raw.page) ?? "1", 10)
  let minPrice = toNumber(first(raw.minPrice))
  let maxPrice = toNumber(first(raw.maxPrice))
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    const oldMinPrice = minPrice
    minPrice = maxPrice
    maxPrice = oldMinPrice
  }
  const rating = toNumber(first(raw.rating))
  const sort = first(raw.sort)

  return {
    page: Number.isFinite(page) && page > 0 ? page : 1,
    category: first(raw.category),
    subcategory: first(raw.subcategory),
    brand: first(raw.brand),
    minPrice,
    maxPrice,
    rating:
      rating && rating >= 1 && rating <= 4 ? Math.floor(rating) : undefined,
    sort:
      sort && SORT_OPTIONS.some((option) => option.value === sort)
        ? sort
        : undefined,
  }
}

// the GET form sends empty fields (?minPrice=&rating=); the page redirects to a clean URL
export function hasEmptyValues(raw: RawParams) {
  return Object.values(raw).some(
    (v) => v === "" || (Array.isArray(v) && v.includes(""))
  )
}

export function filtersToQuery(f: Partial<ProductFilters>): string {
  const q = new URLSearchParams()
  if (f.category) q.set("category", f.category)
  if (f.subcategory) q.set("subcategory", f.subcategory)
  if (f.brand) q.set("brand", f.brand)
  if (f.minPrice !== undefined) q.set("minPrice", String(f.minPrice))
  if (f.maxPrice !== undefined) q.set("maxPrice", String(f.maxPrice))
  if (f.rating) q.set("rating", String(f.rating))
  if (f.sort) q.set("sort", f.sort)
  return q.toString()
}

export function buildProductsUrl(f: Partial<ProductFilters>): string {
  const qs = [filtersToQuery(f), f.page && f.page > 1 ? `page=${f.page}` : ""]
    .filter(Boolean)
    .join("&")
  return qs ? `/products?${qs}` : "/products"
}
