import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUser } from "@fortawesome/free-solid-svg-icons"
import { fmt } from "@/lib/orders/pricing"

type Props = {
  count: number
  subtotal: number
}

export default function GuestSummary({
  count,
  subtotal,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24">
      <div className="bg-gray-900 p-5">
        <h2 className="text-lg font-bold text-white">Order Summary</h2>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex justify-between text-gray-600">
          <span>
            Subtotal ({count} {count === 1 ? "item" : "items"})
          </span>
          <span className="font-semibold">{fmt(subtotal)} EGP</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className="font-medium text-green-600">
            Calculated at checkout
          </span>
        </div>
        <hr className="border-gray-200" />
        <div className="flex justify-between text-lg font-bold">
          <span>Estimated Total</span>
          <span className="text-primary-600">{fmt(subtotal)} EGP</span>
        </div>

        <div className="space-y-3 pt-4">
          <Link
            href="/login?callbackUrl=/cart"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3.5 font-semibold text-white transition-all hover:bg-primary-700"
          >
            <FontAwesomeIcon icon={faUser} />
            Login to Checkout
          </Link>
          <p className="text-center text-xs text-gray-400">
            Don’t have an account?{" "}
            <Link
              href="/register?callbackUrl=/cart"
              className="text-primary-600 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>

        <div className="space-y-2 border-t border-gray-100 pt-4">
          <p className="text-xs text-gray-500">
            ✓ Your cart items will be saved
          </p>
          <p className="text-xs text-gray-500">✓ Track your orders easily</p>
          <p className="text-xs text-gray-500">
            ✓ Access exclusive member deals
          </p>
        </div>
      </div>
    </div>
  )
}
