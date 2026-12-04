import {
  AllSpecificSubcategoryResponse,
  AllSubcategoriesResponse,
  Subcategory,
} from "@/types/categories/subcategories.types"

const BASE_URL = "https://ecommerce.routemisr.com/api/v1"
const CACHE = { revalidate: 3600, tags: ["subcategories"] }

export async function getAllSubCategories(limit = 100): Promise<Subcategory[]> {
  try {
    const response = await fetch(`${BASE_URL}/subcategories?limit=${limit}`, {
      next: CACHE,
    })
    if (!response.ok) {
      throw new Error(`Subcategories request failed (${response.status})`)
    }
    const body: AllSubcategoriesResponse = await response.json()
    return body.data ?? []
  } catch (error) {
    console.error(error)
    return []
  }
}

export async function getSpecificSubCategory(
  subcategoryId: string
): Promise<Subcategory | null> {
  try {
    const response = await fetch(`${BASE_URL}/subcategories/${subcategoryId}`, {
      next: CACHE,
    })
    if (!response.ok) {
      throw new Error(`Subcategory request failed (${response.status})`)
    }
    const body: AllSpecificSubcategoryResponse = await response.json()
    return body.data ?? null
  } catch (error) {
    console.error(error)
    return null
  }
}

export async function getAllSubCategoriesOnCategory(
  categoryId: string
): Promise<Subcategory[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/categories/${categoryId}/subcategories?limit=100`,
      { next: CACHE }
    )
    if (!response.ok) {
      throw new Error(`Subcategories request failed (${response.status})`)
    }
    const body: AllSubcategoriesResponse = await response.json()
    // safety net in case the endpoint returns every subcategory
    return (body.data ?? []).filter((s) => s.category === categoryId)
  } catch (error) {
    console.error(error)
    return []
  }
}
