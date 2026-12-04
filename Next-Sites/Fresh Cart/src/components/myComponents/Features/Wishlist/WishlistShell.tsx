import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faHeart } from "@fortawesome/free-solid-svg-icons"

type Props = { count: number; children: React.ReactNode }

export default function WishlistShell({ count, children }: Props) {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="border-b border-gray-100 bg-white">
        <div className="container mx-auto px-4 py-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-sm text-gray-500"
          >
            <Link href="/" className="transition-colors hover:text-primary-600">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-gray-900">
              Wishlist
            </span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
              <FontAwesomeIcon
                icon={faHeart}
                className="text-xl text-red-500"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-sm text-gray-500">
                {count} {count === 1 ? "item" : "items"} saved
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
          <div className="hidden grid-cols-12 gap-4 border-b border-gray-100 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-500 md:grid">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Status</div>
            <div className="col-span-2 text-center">Actions</div>
          </div>
          <div className="divide-y divide-gray-100">{children}</div>
        </div>

        <div className="mt-8">
          <Link
            href="/products"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-primary-600"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
