export interface AllCategoriesResponse {
  results: number
  metadata: Metadata
  data: Category[]
}

export interface Category {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}

export interface Metadata {
  // nextPage?: number
  currentPage: number
  numberOfPages: number
  limit: number
}

/**************** Get Specific Category Response ****************/
export interface AllSpecificCategoryResponse {
  data: Category
}
