import {
  AllBrandsResponse,
  AllSpecificBrandResponse,
  Brand,
} from "@/types/brands/brands.types"

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/brands"
const CACHE = { revalidate: 3600, tags: ["brands"] } // keeps the home page static and refreshes it hourly

export async function getAllBrands(limit = 100): Promise<Brand[]> {
  try {
    const response = await fetch(`${BASE_URL}?limit=${limit}`, { next: CACHE })
    if (!response.ok) {
      throw new Error(`Brands request failed (${response.status})`)
    }
    const body: AllBrandsResponse = await response.json()
    return body.data ?? []
  } catch (error) {
    console.error(error)
    return [] // the section hides itself instead of breaking the whole home page
  }
}

// null = not found (or the request failed), so the page can call notFound()
export async function getSpecificBrand(brandId: string): Promise<Brand | null> {
  try {
    const response = await fetch(`${BASE_URL}/${brandId}`, { next: CACHE })
    if (!response.ok) {
      throw new Error(`Brand request failed (${response.status})`)
    }
    const body: AllSpecificBrandResponse = await response.json()
    return body.data ?? null
  } catch (error) {
    console.error(error)
    return null
  }
}
