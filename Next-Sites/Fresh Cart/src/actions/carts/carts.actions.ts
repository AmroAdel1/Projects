"use server"

import { revalidatePath } from "next/cache"
import { getAccessToken } from "@/lib/tokens/getAccessToken"
import type {
  AllCartResponse,
  AllClearCartResponse,
  CartActionResult,
  ClearCartActionResult,
} from "@/types/carts/carts.types"

const CART_API = "https://ecommerce.routemisr.com/api/v2/cart"

export async function addProductToCart(
  productId: string
): Promise<CartActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(CART_API, {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllCartResponse = await response.json()
    if (response.ok && data.status === "success") {
      return { ...data, status: "success" }
    }
    return { status: "fail", message: data.message ?? "Failed to add to cart" }
  } catch {
    return { status: "fail", message: "Failed to add to cart" }
  }
}

export async function updateProductCount(
  productId: string,
  count: number
): Promise<CartActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${CART_API}/${productId}`, {
      method: "PUT",
      body: JSON.stringify({ count }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllCartResponse = await response.json()
    if (response.ok && data.status === "success") {
      revalidatePath("/cart")
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to update product",
    }
  } catch {
    return { status: "fail", message: "Failed to update product" }
  }
}

export async function deleteProductFromCart(
  productId: string
): Promise<CartActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${CART_API}/${productId}`, {
      method: "DELETE",
      headers: { token },
    })
    const data: AllCartResponse = await response.json()
    if (response.ok && data.status === "success") {
      revalidatePath("/cart")
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to delete product from cart",
    }
  } catch {
    return { status: "fail", message: "Failed to delete product from cart" }
  }
}

export async function clearProductsFromCart(): Promise<ClearCartActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(CART_API, {
      method: "DELETE",
      headers: { token },
    })
    const data: AllClearCartResponse = await response.json()
    if (response.ok && data.status === "success") {
      revalidatePath("/cart")
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to clear product from cart",
    }
  } catch {
    return { status: "fail", message: "Failed to clear product from cart" }
  }
}

export async function getUserCart(): Promise<CartActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(CART_API, {
      headers: { token },
    })
    const data: AllCartResponse = await response.json()
    if (response.ok && data.status === "success") {
      return { ...data, status: "success" }
    }
    return { status: "fail", message: data.message ?? "Failed to get cart" }
  } catch {
    return { status: "fail", message: "Failed to get cart" }
  }
}

// apply coupon
