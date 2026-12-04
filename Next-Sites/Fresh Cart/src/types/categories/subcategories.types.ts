export interface AllSubcategoriesResponse {
  results: number
  metadata: Metadata
  data: Subcategory[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface Subcategory {
  _id: string
  name: string
  slug: string
  category: string
  createdAt: string
  updatedAt: string
}

/**************** Get Specific Subcategory Response ****************/
export interface AllSpecificSubcategoryResponse {
  data: Subcategory
}
