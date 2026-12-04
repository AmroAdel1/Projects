import type { Product } from "@/types/products/products.types"
import { SearchFilters } from "./searchFilters"

export const SEARCH_PAGE_SIZE = 12

export type Facets = {
  categories: Record<string, number>
  brands: Record<string, number>
}

// lowercase, no accents, apostrophes dropped ("Men's" matches "mens")
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")

// the price the shopper actually pays
const effectivePrice = (p: Product) =>
  p.priceAfterDiscount && p.priceAfterDiscount < p.price
    ? p.priceAfterDiscount
    : p.price

const haystack = (p: Product) =>
  normalize(`${p.title} ${p.brand?.name ?? ""} ${p.category?.name ?? ""}`)

function relevance(p: Product, phrase: string, tokens: string[]) {
  const title = normalize(p.title)
  const words = title.split(/\s+/)
  let score = 0
  if (title === phrase) score += 100
  if (title.startsWith(phrase)) score += 50
  if (title.includes(phrase)) score += 25
  for (const token of tokens) {
    if (words.some((w) => w.startsWith(token))) score += 5
    if (title.includes(token)) score += 2
  }
  return score
}

// `skip` leaves one facet group out, which is how each option's count is computed
function createMatcher(
  f: SearchFilters,
  tokens: string[],
  skip?: "categories" | "brands"
) {
  const categories =
    skip === "categories" ? new Set<string>() : new Set(f.categories)
  const brands = skip === "brands" ? new Set<string>() : new Set(f.brands)

  return (p: Product) => {
    if (tokens.length > 0) {
      const text = haystack(p)
      if (!tokens.every((t) => text.includes(t))) return false
    }
    if (categories.size > 0 && !categories.has(p.category?._id ?? ""))
      return false
    if (brands.size > 0 && !brands.has(p.brand?._id ?? "")) return false

    const price = effectivePrice(p)
    if (f.minPrice !== undefined && price < f.minPrice) return false
    if (f.maxPrice !== undefined && price > f.maxPrice) return false
    return true
  }
}

export function runSearch(all: Product[], f: SearchFilters) {
  const phrase = normalize(f.q).trim()
  const tokens = phrase.split(/\s+/).filter(Boolean)
  const items = all.filter(createMatcher(f, tokens))

  // facet counts
  const withoutCategories = createMatcher(f, tokens, "categories")
  const withoutBrands = createMatcher(f, tokens, "brands")
  const facets: Facets = { categories: {}, brands: {} }
  for (const p of all) {
    const categoryId = p.category?._id
    const brandId = p.brand?._id
    if (categoryId && withoutCategories(p)) {
      facets.categories[categoryId] = (facets.categories[categoryId] ?? 0) + 1
    }
    if (brandId && withoutBrands(p)) {
      facets.brands[brandId] = (facets.brands[brandId] ?? 0) + 1
    }
  }

  switch (f.sort) {
    case "price":
      items.sort((a, b) => effectivePrice(a) - effectivePrice(b))
      break
    case "-price":
      items.sort((a, b) => effectivePrice(b) - effectivePrice(a))
      break
    case "-ratingsAverage":
      items.sort((a, b) => b.ratingsAverage - a.ratingsAverage)
      break
    case "title":
      items.sort((a, b) => a.title.localeCompare(b.title))
      break
    case "-title":
      items.sort((a, b) => b.title.localeCompare(a.title))
      break
    default:
      if (tokens.length > 0) {
        const scores = new Map(
          items.map((p) => [p._id, relevance(p, phrase, tokens)])
        )
        items.sort(
          (a, b) => (scores.get(b._id) ?? 0) - (scores.get(a._id) ?? 0)
        )
      }
  }

  const total = items.length
  const totalPages = Math.max(1, Math.ceil(total / SEARCH_PAGE_SIZE))
  const page = Math.min(f.page, totalPages)

  return {
    items: items.slice((page - 1) * SEARCH_PAGE_SIZE, page * SEARCH_PAGE_SIZE),
    total,
    page,
    totalPages,
    facets,
  }
}
