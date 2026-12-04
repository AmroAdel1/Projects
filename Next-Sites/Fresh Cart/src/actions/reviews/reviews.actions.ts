"use server"

import { getAccessToken } from "@/lib/tokens/getAccessToken"
import type {
  AllGetProductReviews,
  AllGetReviewByIdResponse,
  AllReviewsResponse,
  Review1,
  ReviewsActionResult,
} from "@/types/reviews/reviews.types"
import { revalidatePath, updateTag } from "next/cache"

const PRODUCTS_URL = "https://ecommerce.routemisr.com/api/v1/products"
const REVIEWS_URL = "https://ecommerce.routemisr.com/api/v1/reviews"

type ApiError = { message?: string }
type DeleteResult = { status: "success" } | { status: "fail"; message: string }
type Me = {
  id?: string
  name?: string
} | null

export interface ReviewInput {
  review: string
  rating: number
}

export async function createProductReview(
  productId: string,
  values: ReviewInput
): Promise<ReviewsActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${PRODUCTS_URL}/${productId}/reviews`, {
      method: "POST",
      body: JSON.stringify({
        review: values.review.trim(),
        rating: values.rating,
      }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllReviewsResponse & ApiError = await response.json()

    if (response.ok && data.data) {
      updateTag(`product-${productId}`)
      revalidatePath(`/products/${productId}`) // refreshes the average rating
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed To Add Your Review",
    }
  } catch {
    return { status: "fail", message: "Failed To Add Your Review" }
  }
}

export async function updateProductReview(
  reviewId: string,
  productId: string,
  values: ReviewInput
): Promise<ReviewsActionResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${REVIEWS_URL}/${reviewId}`, {
      method: "PUT",
      body: JSON.stringify({
        review: values.review.trim(),
        rating: values.rating,
      }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllReviewsResponse & ApiError = await response.json()

    if (response.ok && data.data) {
      updateTag(`product-${productId}`)
      revalidatePath(`/products/${productId}`) // refreshes the average rating
      return { ...data, status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed To Update Your Review",
    }
  } catch {
    return { status: "fail", message: "Failed To Update Your Review" }
  }
}

export async function deleteProductReview(
  reviewId: string,
  productId: string
): Promise<DeleteResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${REVIEWS_URL}/${reviewId}`, {
      method: "DELETE",
      headers: { token },
    })

    if (response.ok) {
      updateTag(`product-${productId}`)
      revalidatePath(`/products/${productId}`)
      return { status: "success" }
    }

    const data: ApiError = await response.json().catch(() => ({}))
    return {
      status: "fail",
      message: data.message ?? "Failed To Delete Your Review",
    }
  } catch {
    return { status: "fail", message: "Failed To Delete Your Review" }
  }
}

export async function getProductReviews(productId: string): Promise<Review1[]> {
  try {
    const response = await fetch(
      `${PRODUCTS_URL}/${productId}/reviews?limit=50`,
      {
        cache: "no-store",
      }
    )
    if (!response.ok) return []

    const body: AllGetProductReviews = await response.json()
    return body.data ?? []
  } catch {
    return []
  }
}

// who is signed in, read from the API token (null for guests); used to spot "my review"
export async function getReviewerIdentity(): Promise<Me> {
  const token = await getAccessToken()
  if (!token) return null
  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64url").toString("utf8")
    )
    return { id: payload.id ?? payload.userId, name: payload.name }
  } catch {
    return {}
  }
}

// Not Used Apis
export async function getAllReviews(): Promise<AllReviewsResponse[]> {
  try {
    const response = await fetch(`${REVIEWS_URL}`, {
      next: { revalidate: 60 },
    })
    if (!response.ok) return []

    const body = await response.json()
    return body.data ?? []
  } catch {
    return []
  }
}

export async function getReviewsById(
  reviewId: string
): Promise<AllGetReviewByIdResponse[]> {
  try {
    const response = await fetch(`${REVIEWS_URL}/${reviewId}`, {
      next: { revalidate: 60 },
    })
    if (!response.ok) return []

    const body = await response.json()
    return body.data ?? []
  } catch {
    return []
  }
}
