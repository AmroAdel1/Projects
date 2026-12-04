"use client"

import { useState } from "react"
import {
  createProductReview,
  deleteProductReview,
  updateProductReview,
} from "@/actions/reviews/reviews.actions"
import type { Review1 } from "@/types/reviews/reviews.types"
import ReviewsForm, { type ReviewValues } from "./ReviewsForm"

type Props = {
  productId: string
  add?: boolean
  edit?: boolean
  delete?: boolean
  review?: Review1
}

export default function ReviewButtons({
  productId,
  add = false,
  edit = false,
  delete: canDelete = false,
  review,
}: Props) {
  const [mode, setMode] = useState<"idle" | "add" | "edit">("idle")
  const [error, setError] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleAdd(values: ReviewValues) {
    const result = await createProductReview(productId, values)
    if (result.status === "fail") return result.message

    setMode("idle") // close modal
    return null
  }

  async function handleUpdate(values: ReviewValues) {
    if (!review) return "Review not found"

    const result = await updateProductReview(review._id, productId, values)
    if (result.status === "fail") return result.message

    setMode("idle") // close modal
    return null
  }

  async function handleDelete() {
    if (!review) return

    setError(null)
    setIsDeleting(true)
    const result = await deleteProductReview(review._id, productId)
    setIsDeleting(false)
    if (result.status === "success") {
      setConfirmDelete(false)
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="w-full space-y-3">
      {mode === "idle" && (
        <div className="flex gap-4">
          {add && (
            <button
              type="button"
              onClick={() => setMode("add")}
              className="font-medium text-primary-600 hover:text-primary-700"
            >
              Write a Review
            </button>
          )}
          {edit && review && (
            <button
              type="button"
              onClick={() => setMode("edit")}
              className="text-gray-500 hover:text-primary-600"
            >
              Edit
            </button>
          )}
          {canDelete && review && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="text-gray-500 hover:text-red-500"
            >
              Delete
            </button>
          )}
        </div>
      )}

      {mode === "add" && (
        <ReviewsForm
          submitLabel="Submit Review"
          onSubmit={handleAdd}
          onCancel={() => setMode("idle")}
        />
      )}

      {mode === "edit" && review && (
        <ReviewsForm
          initial={{ review: review.review, rating: review.rating }}
          submitLabel="Save Changes"
          onSubmit={handleUpdate}
          onCancel={() => setMode("idle")}
        />
      )}

      {error && (
        <p role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-review-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Cancel deleting review"
            onClick={() => setConfirmDelete(false)}
            className="absolute inset-0 bg-black/50"
          />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2
              id="delete-review-title"
              className="text-lg font-bold text-gray-900"
            >
              Delete your review?
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              This action cannot be undone.
            </p>
            {error && (
              <p role="alert" className="mt-3 text-sm text-red-500">
                {error}
              </p>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                disabled={isDeleting}
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-70"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isDeleting ? "Deleting..." : "Delete review"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
