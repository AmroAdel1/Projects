import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"
import { faHeart } from "@fortawesome/free-regular-svg-icons"

export default function WishlistEmpty({ signedIn }: { signedIn: boolean }) {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-sm text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gray-100">
          <FontAwesomeIcon icon={faHeart} className="text-3xl text-gray-400" />
        </div>
        <h2 className="mb-2 text-xl font-bold text-gray-900">
          Your wishlist is empty
        </h2>
        <p className="mb-6 text-sm text-gray-500">
          Browse products and save your favorites here.
          {!signedIn && " Sign in to sync your wishlist across devices."}
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            Browse Products
            <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
          </Link>
          {!signedIn && (
            <Link
              href="/login?callbackUrl=/wishlist"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
