import { CartItem } from "../carts/carts.types"
import { Brand, Category, Subcategory } from "../products/products.types"

export interface AllOrderResponse {
  status: string
  message: string
  user: User
  pricing: Pricing
  data: Order
}

export interface User {
  id: string
  name: string
  email: string
}

export interface Pricing {
  cartPrice: number
  taxPrice: number
  shippingPrice: number
  totalOrderPrice: number
}

export interface Order {
  shippingAddress: ShippingAddress
  taxPrice: number
  shippingPrice: number
  totalOrderPrice: number
  paymentMethodType: string
  isPaid: boolean
  isDelivered: boolean
  user: User2
  cartItems: CartItem[]
  createdAt: string
  updatedAt: string
  id: number
  paidAt?: string
}

export interface ShippingAddress {
  details: string
  phone: string
  city: string
  postalCode?: string
}

export interface User2 {
  _id: string
  name: string
  email: string
  phone: string
}

export interface Product {
  subcategory: Subcategory[]
  ratingsQuantity: number
  title: string
  imageCover: string
  category: Category
  brand: Brand
  ratingsAverage: number
  id: string
}

/**************** Create Order Response ****************/
export interface AllCreateOrderResponse {
  status: string
  data: Order2
}
export interface Order2 {
  taxPrice: number
  shippingPrice: number
  totalOrderPrice: number
  paymentMethodType: string
  isPaid: boolean
  isDelivered: boolean
  user: string
  cartItems: CartItem[]
  shippingAddress: ShippingAddress
  createdAt: string
  updatedAt: string
  id: number
}

/**************** Get All Orders Response ****************/
export interface AllGetAllOrdersResponse {
  results: number
  metadata: Metadata
  data: Order[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

/**************** Get User Orders Response ****************/
export type AllGetUserOrdersResponse = Order[]

/**************** Checkout Session Response ****************/
export interface AllCheckOutSessionResponse {
  status: string
  session: Session
}

export interface Session {
  url: string
  success_url: string
  cancel_url: string
}

export type OrderActionResult<SuccessData> =
  ({ status: "success" } & SuccessData) | { status: "fail"; message: string }
