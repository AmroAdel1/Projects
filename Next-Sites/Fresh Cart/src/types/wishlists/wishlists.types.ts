import { Product } from "../products/products.types"

export interface AllWishlistResponse {
  status: string
  message: string
  data: string[]
}

/**************** Get User Wishlist Response ****************/
export interface AllGetUserWishlistResponse {
  status: string
  count: number
  data: Product[]
}

export type WishlistActionResult =
  | (Omit<AllWishlistResponse, "status"> & { status: "success" })
  | { status: "fail"; message: string }

export type GetUserWishlistResult =
  | { status: "success"; count: number; data: Product[] }
  | { status: "fail"; message: string }
