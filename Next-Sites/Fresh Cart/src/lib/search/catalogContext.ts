import {
  getAllCategories,
  getSpecificCategory,
} from "@/api/categories/categories.api"
import {
  getAllSubCategoriesOnCategory,
  getSpecificSubCategory,
} from "@/api/categories/subcategories.api"
import { getAllBrands, getSpecificBrand } from "@/api/brands/brands.api"
import type { ProductFilters } from "./productFilters"

export async function getCatalogContext(
  filters: Pick<ProductFilters, "category" | "subcategory" | "brand">
) {
  const subcategory = filters.subcategory
    ? await getSpecificSubCategory(filters.subcategory)
    : null
  // a subcategory knows its parent, so ?subcategory= alone is enough
  const categoryId = filters.category ?? subcategory?.category

  const [category, siblings, categories, brand, brands] = await Promise.all([
    categoryId ? getSpecificCategory(categoryId) : null,
    categoryId ? getAllSubCategoriesOnCategory(categoryId) : [],
    categoryId ? [] : getAllCategories(50),
    filters.brand ? getSpecificBrand(filters.brand) : null,
    getAllBrands(100),
  ])

  return {
    subcategory,
    category,
    categoryId,
    siblings,
    categories,
    brand,
    brands,
  }
}

export type CatalogContext = Awaited<ReturnType<typeof getCatalogContext>>

// loads the names and siblings that the hero, chips and facets need. All calls are cached.
