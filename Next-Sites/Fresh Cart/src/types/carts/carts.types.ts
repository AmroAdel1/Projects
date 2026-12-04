import { Brand, Category, Subcategory } from "../products/products.types"

export interface AllCartResponse {
  status: string
  message: string
  numOfCartItems: number
  cartId: string
  data: Cart
}

export interface Cart {
  _id: string
  cartOwner: string
  products: CartItem[]
  createdAt: string
  updatedAt: string
  totalCartPrice: number
}

export interface CartItem {
  _id: string
  count: number
  product: Product
  price: number
}

export interface Product {
  _id: string
  subcategory: Subcategory[]
  title: string
  slug: string
  quantity: number
  imageCover: string
  category: Category
  brand: Brand
  ratingsAverage: number
}

/**************** Clear Cart Response ****************/
export interface AllClearCartResponse {
  status: string
  message: string
  numOfCartItems: number
  cartId: string | null
  data: ClearCart
}

export interface ClearCart {
  products: unknown[]  
  totalCartPrice: number
}

/* apply coupon to cart */

export type CartActionResult =
  | (Omit<AllCartResponse, "status"> & { status: "success" })
  | { status: "fail"; message: string }

export type ClearCartActionResult =
  | (Omit<AllClearCartResponse, "status"> & { status: "success" })
  | { status: "fail"; message: string }
