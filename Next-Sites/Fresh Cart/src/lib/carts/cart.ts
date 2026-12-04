import type { CartActionResult } from "@/types/carts/carts.types"

export type CartLine = {
  productId: string
  title: string
  imageCover: string
  categoryName?: string
  unitPrice: number
  count: number
  stock?: number
}

export function cartProductIds(result: CartActionResult): string[] {
  if (result.status !== "success") return []
  return result.data.products.map((item) => item.product._id)
}

export function cartLinesFromResult(result: CartActionResult): CartLine[] {
  if (result.status !== "success") return []
  return result.data.products.map((item) => ({
    productId: item.product._id,
    title: item.product.title,
    imageCover: item.product.imageCover,
    categoryName: item.product.category?.name,
    unitPrice: item.price,
    count: item.count,
    stock: item.product.quantity,
  }))
}
