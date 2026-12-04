"use client"

import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSpinner, faStar } from "@fortawesome/free-solid-svg-icons"
import { faStar as faStarOutline } from "@fortawesome/free-regular-svg-icons"

export const reviewSchema = z.object({
  review: z
    .string()
    .trim()
    .min(1, "Please write your review")
    .max(500, "Review must be 500 characters or less"),
  rating: z.number().int().min(1, "Please select a rating").max(5),
})

export type ReviewValues = z.infer<typeof reviewSchema>

type Props = {
  initial?: ReviewValues
  submitLabel: string
  onSubmit: (values: ReviewValues) => Promise<string | null>
  onCancel: () => void
}

function RatingInput({
  value,
  onChange,
}: {
  value: number
  onChange: (value: number) => void
}) {
  return (
    <div role="radiogroup" aria-label="Your rating" className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} ${n === 1 ? "star" : "stars"}`}
          onClick={() => onChange(n)}
          className="text-2xl text-yellow-400 transition hover:scale-110"
        >
          <FontAwesomeIcon icon={n <= value ? faStar : faStarOutline} />
        </button>
      ))}
    </div>
  )
}

export default function ReviewsForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
}: Props) {
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      review: initial?.review ?? "",
      rating: initial?.rating ?? 0,
    },
  })

  async function handleFormSubmit(values: ReviewValues) {
    setServerError(null)
    const problem = await onSubmit(values)
    if (problem) {
      setServerError(problem)
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
      className="mb-6 rounded-lg bg-gray-50 p-4"
    >
      <p className="mb-2 text-sm font-medium text-gray-700">Your rating</p>

      <Controller
        name="rating"
        control={control}
        render={({ field }) => (
          <RatingInput value={field.value} onChange={field.onChange} />
        )}
      />

      {errors.rating && (
        <p role="alert" className="mt-1 text-sm text-red-500">
          *{errors.rating.message}
        </p>
      )}

      <label
        htmlFor="review-text"
        className="mt-4 mb-2 block text-sm font-medium text-gray-700"
      >
        Your review
      </label>

      <textarea
        id="review-text"
        rows={4}
        maxLength={500}
        placeholder="Share what you liked or didn’t like"
        aria-invalid={!!errors.review}
        aria-describedby={errors.review ? "review-text-error" : undefined}
        className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 aria-[invalid=true]:border-red-300"
        {...register("review")}
      />

      {errors.review && (
        <p
          id="review-text-error"
          role="alert"
          className="mt-1 text-sm text-red-500"
        >
          *{errors.review.message}
        </p>
      )}

      {serverError && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          *{serverError}
        </p>
      )}

      <div className="mt-4 flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting && <FontAwesomeIcon icon={faSpinner} spin />}
          {submitLabel}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-70"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
