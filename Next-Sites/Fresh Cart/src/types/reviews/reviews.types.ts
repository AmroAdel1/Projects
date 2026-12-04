export interface AllReviewsResponse {
  data: Review
}

export interface Review {
  _id: string
  review: string
  rating: number
  product: string
  user: string
  createdAt: string
  updatedAt: string
}

/**************** Get Product Review Response ****************/
export interface AllGetProductReviews {
  results: number
  metadata: Metadata
  data: Review1[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage?: number
}

export interface Review1 {
  _id: string
  review: string
  rating: number
  product: string
  user: User
  createdAt: string
  updatedAt: string
}

export interface User {
  _id: string
  name: string
}

/**************** GetProductById/UpdateReview Response ****************/
export interface AllGetReviewByIdResponse {
  data: Review1
}

export type ReviewsActionResult =
  | (Omit<AllReviewsResponse, "status"> & { status: "success" })
  | { status: "fail"; message: string }
