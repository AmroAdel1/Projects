import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons"

export default function CheckoutEmpty() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-amber-50 to-orange-50">
          <FontAwesomeIcon
            icon={faTriangleExclamation}
            className="text-4xl text-amber-500"
          />
        </div>
        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          Your cart is empty
        </h2>
        <p className="mb-6 text-gray-500">
          Add some items to your cart before checking out.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-primary-700 px-8 py-3.5 font-semibold text-white shadow-lg shadow-primary-600/20 transition-all hover:from-primary-700 hover:to-primary-800"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
