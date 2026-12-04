import type {
  Category,
  AllCategoriesResponse,
  AllSpecificCategoryResponse,
} from "@/types/categories/categories.types"

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/categories"
const CACHE = { revalidate: 3600, tags: ["categories"] } // keeps the home page static and refreshes it hourly

export async function getAllCategories(limit = 12): Promise<Category[]> {
  try {
    const response = await fetch(`${BASE_URL}?limit=${limit}`, { next: CACHE })
    if (!response.ok) {
      throw new Error(`Categories request failed (${response.status})`)
    }
    const body: AllCategoriesResponse = await response.json()
    return body.data ?? []
  } catch (error) {
    console.error(error)
    return [] // the section hides itself instead of breaking the whole home page
  }
}

// null = not found (or the request failed), so the page can call notFound()
export async function getSpecificCategory(
  categoryId: string
): Promise<Category | null> {
  try {
    const response = await fetch(`${BASE_URL}/${categoryId}`, { next: CACHE })
    if (!response.ok) {
      throw new Error(`Category request failed (${response.status})`)
    }
    const body: AllSpecificCategoryResponse = await response.json()
    return body.data ?? null
  } catch (error) {
    console.error(error)
    return null
  }
}
