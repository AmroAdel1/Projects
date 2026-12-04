import {
  getProductReviews,
  getReviewerIdentity,
} from "@/actions/reviews/reviews.actions"
import StarRating from "@/components/myComponents/Features/Home/FeaturedProducts/StarRating"
import ReviewsClient from "./ReviewsClient"

type Props = {
  productId: string
  average: number
  total: number
}

export default async function ProductReviews({
  productId,
  average,
  total,
}: Props) {
  const [reviews, me] = await Promise.all([
    getProductReviews(productId),
    getReviewerIdentity(),
  ])

  const myReview = me?.id
    ? reviews.find((review) => review.user?._id === me.id)
    : undefined

  const percent = (star: number) =>
    reviews.length === 0
      ? 0
      : Math.round(
          (reviews.filter((review) => Math.round(review.rating) === star)
            .length /
            reviews.length) *
            100
        )

  return (
    <div
      id="panel-reviews"
      role="tabpanel"
      aria-labelledby="tab-reviews"
      className="space-y-6"
    >
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
        <div className="text-center">
          <div className="mb-2 text-5xl font-bold text-gray-900">
            {average.toFixed(1)}
          </div>

          <StarRating rating={average} />

          <p className="mt-2 text-sm text-gray-500">Based on {total} reviews</p>
        </div>

        <div className="w-full flex-1">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="mb-2 flex items-center gap-3">
              <span className="w-12 text-sm text-gray-600">{star} star</span>

              <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-yellow-400"
                  style={{ width: `${percent(star)}%` }}
                />
              </div>

              <span className="w-10 text-sm text-gray-500">
                {percent(star)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Customer Reviews
        </h3>

        <ReviewsClient
          productId={productId}
          reviews={reviews}
          me={me}
          myReviewId={myReview?._id ?? null}
        />
      </div>
    </div>
  )
}
