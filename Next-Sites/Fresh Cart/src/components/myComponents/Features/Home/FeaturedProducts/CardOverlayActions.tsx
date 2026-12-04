"use client"

import { useContext } from "react"
import Link from "next/link"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowsRotate,
  faHeart as faHeartSolid,
} from "@fortawesome/free-solid-svg-icons"
import { faHeart, faEye } from "@fortawesome/free-regular-svg-icons"
import { WishList } from "@/context/WishListContext"

type Props = { productId: string; productTitle: string }

const base =
  "flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition"

export default function CardOverlayActions({ productId, productTitle }: Props) {
  const { isInWishlist, toggleWishlist } = useContext(WishList)
  const wishlisted = isInWishlist(productId)

  return (
    <div className="absolute top-3 right-3 flex flex-col gap-2">
      <button
        type="button"
        onClick={() => toggleWishlist(productId)}
        aria-pressed={wishlisted}
        aria-label={
          wishlisted
            ? `Remove ${productTitle} from wishlist`
            : `Add ${productTitle} to wishlist`
        }
        className={`${base} ${wishlisted ? "text-red-500" : "hover:text-red-500"}`}
      >
        <FontAwesomeIcon icon={wishlisted ? faHeartSolid : faHeart} />
      </button>

      <button
        type="button"
        onClick={() => toast.info("Compare isn’t available yet")}
        aria-label={`Compare ${productTitle}`}
        className={`${base} hover:text-primary-600`}
      >
        <FontAwesomeIcon icon={faArrowsRotate} />
      </button>

      <Link
        href={`/products/${productId}`}
        aria-label={`View details for ${productTitle}`}
        className={`${base} hover:text-primary-600`}
      >
        <FontAwesomeIcon icon={faEye} />
      </Link>
    </div>
  )
}
