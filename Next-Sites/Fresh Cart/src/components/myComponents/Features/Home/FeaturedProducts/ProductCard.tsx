import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/types/products/products.types"
import StarRating from "./StarRating"
import CardOverlayActions from "./CardOverlayActions"
import AddToCartButton from "./AddToCartButton"

// matches the grid: 2 / 3 / 4 / 5 columns
const imageSizes =
  "(min-width:1024px) 20vw, (min-width:768px) 25vw, (min-width:640px) 33vw, 50vw"

export default function ProductCard({ product }: { product: Product }) {
  const {
    _id,
    title,
    imageCover,
    price,
    priceAfterDiscount,
    ratingsAverage,
    ratingsQuantity,
    category,
  } = product

  const href = `/products/${_id}`
  const salePrice =
    priceAfterDiscount && priceAfterDiscount < price ? priceAfterDiscount : null
  const discount = salePrice
    ? Math.round(((price - salePrice) / price) * 100)
    : 0

  return (
    <article className="h-full overflow-hidden rounded-lg border border-gray-200 bg-white transition duration-300 ease-out hover:-translate-y-[5px] hover:shadow-xl">
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <div className="relative h-60 w-full bg-white">
            <Image
              src={imageCover}
              alt={title}
              fill
              sizes={imageSizes}
              className="object-contain"
            />
          </div>
        </Link>

        {discount > 0 && (
          <span className="absolute top-3 left-3 rounded bg-red-500 px-2 py-1 text-xs text-white">
            -{discount}%
          </span>
        )}

        <CardOverlayActions productId={_id} productTitle={title} />
      </div>
      <div className="p-4">
        <div className="mb-1 text-xs text-gray-500">{category?.name}</div>

        <h3 className="mb-1 font-medium">
          <Link href={href} title={title} className="line-clamp-2">
            {title}
          </Link>
        </h3>

        <div className="mb-2 flex items-center gap-2">
          <StarRating rating={ratingsAverage} />
          <span className="text-xs text-gray-500">
            {ratingsAverage} ({ratingsQuantity})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {salePrice ? (
              <>
                <span className="text-lg font-bold text-primary-600">
                  {salePrice} EGP
                </span>
                <span className="ml-2 text-sm text-gray-500 line-through">
                  {price} EGP
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-gray-800">
                {price} EGP
              </span>
            )}
          </div>
          <AddToCartButton productId={_id} productTitle={title} />
        </div>
      </div>
    </article>
  )
}
