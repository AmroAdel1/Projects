import type {
  AllProductDetailsResponse,
  AllProductsResponse,
  Product,
} from "@/types/products/products.types"
import { cache } from "react"

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/products"
const CACHE = { revalidate: 90, tags: ["products"] }
const CATALOG_CACHE = { revalidate: 300, tags: ["products"] }

type ProductsParams = {
  limit?: number
  page?: number
  sort?: string
  keyword?: string
  category?: string | string[]
  subcategory?: string
  brand?: string | string[]
  minPrice?: number
  maxPrice?: number
  rating?: number
}

const normalizeToArray = (value?: string | string[]) =>
  Array.isArray(value) ? value : value ? [value] : []

function buildProductsQuery(params: ProductsParams): string {
  const query = new URLSearchParams()

  if (params.limit) query.set("limit", String(params.limit))
  if (params.page) query.set("page", String(params.page))
  if (params.sort) query.set("sort", params.sort)
  if (params.keyword) query.set("keyword", params.keyword)
  if (params.subcategory) query.set("subcategory", params.subcategory)
  if (params.minPrice !== undefined)
    query.set("price[gte]", String(params.minPrice))
  if (params.maxPrice !== undefined)
    query.set("price[lte]", String(params.maxPrice))
  if (params.rating) query.set("ratingsAverage[gte]", String(params.rating))

  normalizeToArray(params.category).forEach((id) =>
    query.append("category[in]", id)
  )

  const brands = normalizeToArray(params.brand)
  if (brands.length === 1) query.set("brand", brands[0])
  else brands.forEach((id) => query.append("brand[in]", id))

  return query.toString()
}

export async function getAllProducts(
  params: ProductsParams = {}
): Promise<AllProductsResponse> {
  const query = buildProductsQuery(params)

  const response = await fetch(query ? `${BASE_URL}?${query}` : BASE_URL, {
    next: CACHE,
  })
  if (!response.ok) throw new Error("fetch failed")
  return response.json()
}

export async function getProductDetails(
  id: string
): Promise<AllProductDetailsResponse> {
  const response = await fetch(`${BASE_URL}/${id}`, {
    next: CACHE,
  })
  if (!response.ok) throw new Error("fetch failed")
  return response.json()
}






// the whole catalog, cached for 5 minutes (50 per request, as /products already uses)
export async function getAllProductsCatalog(): Promise<Product[]> {
  const pageSize = 50

  const fetchPage = async (page: number): Promise<AllProductsResponse> => {
    const response = await fetch(`${BASE_URL}?limit=${pageSize}&page=${page}`, {
      next: CATALOG_CACHE,
    })
    if (!response.ok) {
      throw new Error(`Products request failed (${response.status})`)
    }
    return response.json()
  }

  const first = await fetchPage(1)
  const pages = Math.min(first.metadata.numberOfPages, 10)
  const rest = await Promise.all(
    Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => fetchPage(i + 2))
  )

  const all = [first, ...rest].flatMap((r) => r.data)
  return [...new Map(all.map((p) => [p._id, p])).values()]
}

// null for unknown ids and API failures, so the page can call notFound()
export const getProduct = cache(async (id: string): Promise<Product | null> => {
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      next: { ...CACHE, tags: ["products", `product-${id}`] },
    })
    if (!response.ok) return null
    const body: { data?: Product } = await response.json()
    return body.data ?? null
  } catch (error) {
    console.error(error)
    return null
  }
})
