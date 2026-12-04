import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCheck,
  faRotateLeft,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons"
import TabToggleButton from "./TabToggleButton"
import ProductReviews from "../Reviews/ProductReviews"

type Props = {
  id: string
  description: string
  categoryName?: string
  subcategoryName?: string
  brandName?: string
  sold?: number
  ratingsAverage: number
  reviewCount: number
}

const features = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
]
const shippingPoints = [
  "Free shipping on orders over $50",
  "Standard delivery: 3-5 business days",
  "Express delivery available (1-2 business days)",
  "Track your order in real-time",
]
const returnPoints = [
  "30-day hassle-free returns",
  "Full refund or exchange available",
  "Free return shipping on defective items",
  "Easy online return process",
]

export default function ProductTabs({
  id,
  description,
  categoryName,
  subcategoryName,
  brandName,
  sold,
  ratingsAverage,
  reviewCount,
}: Props) {
  const info: [string, string | undefined][] = [
    ["Category", categoryName],
    ["Subcategory", subcategoryName],
    ["Brand", brandName],
    ["Items Sold", sold !== undefined ? `${sold}+ sold` : undefined],
  ]

  return (
    <TabToggleButton
      reviewCount={reviewCount}
      details={
        <div className="space-y-6">
          <div>
            <h3 className="mb-3 text-lg font-semibold text-gray-900">
              About this Product
            </h3>
            <p className="leading-relaxed whitespace-pre-line text-gray-600">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-gray-50 p-4">
              <h4 className="mb-3 font-medium text-gray-900">
                Product Information
              </h4>

              <ul className="space-y-2">
                {info
                  .filter(([, value]) => value) // keeps only truthy values
                  .map(([label, value]) => (
                    <li key={label} className="flex justify-between text-sm">
                      <span className="text-gray-500">{label}</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <h4 className="mb-3 font-medium text-gray-900">Key Features</h4>

              <ul className="space-y-2">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center text-sm text-gray-600"
                  >
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="mr-2 w-4 text-primary-600"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      }
      reviews={
        <ProductReviews
          productId={id}
          average={ratingsAverage}
          total={reviewCount}
        />
      }
      shipping={
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-linear-to-br from-primary-50 to-primary-100 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white">
                  <FontAwesomeIcon icon={faTruck} className="text-xl" />
                </div>

                <h4 className="font-semibold text-gray-900">
                  Shipping Information
                </h4>
              </div>

              <ul className="space-y-3">
                {shippingPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="mt-0.5 text-primary-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-linear-to-br from-green-50 to-green-100 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white">
                  <FontAwesomeIcon icon={faRotateLeft} className="text-xl" />
                </div>

                <h4 className="font-semibold text-gray-900">
                  Returns &amp; Refunds
                </h4>
              </div>

              <ul className="space-y-3">
                {returnPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="mt-0.5 text-green-600"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
              <FontAwesomeIcon icon={faShieldHalved} className="text-2xl" />
            </div>

            <div>
              <h4 className="mb-1 font-semibold text-gray-900">
                Buyer Protection Guarantee
              </h4>

              <p className="text-sm text-gray-600">
                Get a full refund if your order doesn’t arrive or isn’t as
                described. We ensure your shopping experience is safe and
                secure.
              </p>
            </div>
          </div>
        </div>
      }
    />
  )
}
