"use server"

import { revalidatePath } from "next/cache"
import { getAccessToken } from "@/lib/tokens/getAccessToken"
import type {
  AllGetUserWishlistResponse,
  AllWishlistResponse,
  GetUserWishlistResult,
  WishlistActionResult,
} from "@/types/wishlists/wishlists.types"
import type { Product } from "@/types/products/products.types"

const WISHLIST_URL = "https://ecommerce.routemisr.com/api/v1/wishlist"
const PRODUCTS_URL = "https://ecommerce.routemisr.com/api/v1/products"
type ApiError = { message?: string }

export async function addProductToWishlist(
  productId: string
): Promise<WishlistActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(WISHLIST_URL, {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllWishlistResponse & ApiError = await response.json()

    if (response.ok && data.status === "success") {
      revalidatePath("/wishlist")
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to add to wishlist",
    }
  } catch {
    return { status: "fail", message: "Failed to add to wishlist" }
  }
}

export async function removeProductFromWishlist(
  productId: string
): Promise<WishlistActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${WISHLIST_URL}/${productId}`, {
      method: "DELETE",
      headers: { token },
    })
    const data: AllWishlistResponse & ApiError = await response.json()

    if (response.ok && data.status === "success") {
      revalidatePath("/wishlist")
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to remove from wishlist",
    }
  } catch {
    return { status: "fail", message: "Failed to remove from wishlist" }
  }
}

// read only: no revalidatePath here, it isn't allowed while rendering
export async function getUserWishlist(): Promise<GetUserWishlistResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(WISHLIST_URL, {
      headers: { token },
      cache: "no-store",
    })
    const data: AllGetUserWishlistResponse & ApiError = await response.json()

    if (response.ok && data.status === "success") {
      return { status: "success", count: data.count, data: data.data }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to load your wishlist",
    }
  } catch {
    return { status: "fail", message: "Failed to load your wishlist" }
  }
}

async function getProductById(id: string): Promise<Product | null> {
  try {
    const response = await fetch(`${PRODUCTS_URL}/${id}`, {
      next: { revalidate: 300, tags: ["products"] },
    })
    if (!response.ok) return null

    const body: { data?: Product } = await response.json()
    return body.data ?? null
  } catch {
    return null
  }
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  const uniqueIds = [...new Set(ids)].slice(0, 50)
  const products = await Promise.all(uniqueIds.map(getProductById))
  return products.filter((product): product is Product => product !== null)
}
