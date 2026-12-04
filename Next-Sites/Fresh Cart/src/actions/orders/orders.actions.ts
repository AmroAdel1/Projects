"use server"

import { getAccessToken } from "@/lib/tokens/getAccessToken"
import type {
  AllCheckOutSessionResponse,
  AllCreateOrderResponse,
  AllGetUserOrdersResponse,
  Order,
  OrderActionResult,
  ShippingAddress,
} from "@/types/orders/orders.types"
import { revalidatePath } from "next/cache"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
const API = "https://ecommerce.routemisr.com/api"
type ApiError = { message?: string }

// the user's id lives inside the API token
function userIdFromToken(token: string): string | null {
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf8")
    )
    return typeof payload.id === "string" ? payload.id : null
  } catch {
    return null
  }
}

export async function createCashOrder(
  cartId: string,
  address: ShippingAddress
): Promise<OrderActionResult<{ orderId: number }>> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${API}/v2/orders/${cartId}`, {
      method: "POST",
      body: JSON.stringify({ shippingAddress: address }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllCreateOrderResponse & ApiError = await response.json()

    if (response.ok && data.status === "success" && data.data) {
      revalidatePath("/cart")
      revalidatePath("/orders")
      return { status: "success", orderId: data.data.id }
    }
    return {
      status: "fail",
      message: data.message ?? "We couldn’t place your order",
    }
  } catch {
    return { status: "fail", message: "We couldn’t place your order" }
  }
}

export async function createCheckoutSession(
  cartId: string,
  address: ShippingAddress
): Promise<OrderActionResult<{ url: string }>> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(
      `${API}/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(siteUrl)}`,
      {
        method: "POST",
        body: JSON.stringify({ shippingAddress: address }),
        headers: { token, "Content-Type": "application/json" },
      }
    )
    const data: AllCheckOutSessionResponse & ApiError = await response.json()

    const url = data.session?.url
    if (response.ok && url?.startsWith("https://"))
      return { status: "success", url }
    return {
      status: "fail",
      message: data.message ?? "We couldn’t start the payment",
    }
  } catch {
    return { status: "fail", message: "We couldn’t start the payment" }
  }
}

export async function getMyOrders(): Promise<
  OrderActionResult<{ orders: Order[] }>
> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const userId = userIdFromToken(token)
    if (!userId)
      return { status: "fail", message: "We couldn’t identify your account" }

    const response = await fetch(`${API}/v1/orders/user/${userId}`, {
      headers: { token },
      cache: "no-store",
    })
    if (!response.ok)
      return { status: "fail", message: "We couldn’t load your orders" }

    const orders: AllGetUserOrdersResponse = await response.json()
    orders.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    return { status: "success", orders }
  } catch {
    return { status: "fail", message: "We couldn’t load your orders" }
  }
}
