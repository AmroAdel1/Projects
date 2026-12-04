import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBoxOpen, faBagShopping } from "@fortawesome/free-solid-svg-icons"

export default function OrdersEmpty() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <FontAwesomeIcon
        icon={faBoxOpen}
        className="mb-4 text-5xl text-gray-300"
      />
      <h2 className="mb-2 text-xl font-bold text-gray-900">No orders yet</h2>
      <p className="mb-6 max-w-xs text-gray-500">
        When you place orders, they’ll appear here so you can track them.
      </p>
      <Link
        href="/products"
        className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/20 transition-colors hover:bg-primary-700"
      >
        <FontAwesomeIcon icon={faBagShopping} />
        Start Shopping
      </Link>
    </div>
  )
}
