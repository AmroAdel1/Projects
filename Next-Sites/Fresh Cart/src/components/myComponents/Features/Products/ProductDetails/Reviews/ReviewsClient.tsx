import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faStar } from "@fortawesome/free-solid-svg-icons"
import StarRating from "@/components/myComponents/Features/Home/FeaturedProducts/StarRating"
import ReviewButtons from "./ReviewButtons"
import type { Review1 } from "@/types/reviews/reviews.types"
import Link from "next/link"

export type Me = {
  id?: string
  name?: string
} | null

type Props = {
  productId: string
  reviews: Review1[]
  me: Me
  myReviewId: string | null
}

export default function ReviewsClient({
  productId,
  reviews: initialReviews,
  me,
  myReviewId,
}: Props) {
  const myReview = initialReviews.find(
    (review) => review.user?._id === me?.id || review._id === myReviewId
  )

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        {me ? (
          !myReview && <ReviewButtons productId={productId} add />
        ) : (
          <Link
            href={`/login?callbackUrl=/products/${productId}`}
            className="font-medium text-primary-600 hover:text-primary-700"
          >
            Sign in to write a review
          </Link>
        )}
      </div>

      {initialReviews.length === 0 ? (
        <div className="py-8 text-center">
          <FontAwesomeIcon
            icon={faStar}
            className="mb-3 text-4xl text-gray-300"
          />
          <p className="text-gray-500">
            No reviews yet. Be the first to share your thoughts.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-100">
          {initialReviews.map((review) => {
            const mine = me?.id !== undefined && review.user?._id === me.id

            return (
              <li key={review._id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                      {(review.user?.name ?? "?").charAt(0).toUpperCase()}
                    </span>

                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {review.user?.name ?? "Anonymous"}
                        {mine && (
                          <span className="ml-2 text-xs text-primary-600">
                            (you)
                          </span>
                        )}
                      </p>

                      <p className="text-xs text-gray-400">
                        {new Date(review.createdAt).toLocaleDateString(
                          "en-GB",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>

                  <StarRating rating={review.rating} />
                </div>

                <p className="mt-3 text-sm whitespace-pre-line text-gray-600">
                  {review.review}
                </p>

                {mine && (
                  <div className="mt-2">
                    <ReviewButtons
                      productId={productId}
                      review={review}
                      edit
                      delete
                    />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
