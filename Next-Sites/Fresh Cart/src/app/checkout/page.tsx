import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getAccessToken } from "@/lib/tokens/getAccessToken"
import { cartLinesFromResult } from "@/lib/carts/cart"
import { getUserCart } from "@/actions/carts/carts.actions"
import { getLoggedUserAddresses } from "@/actions/addresses/addresses.actions"
import CheckoutEmpty from "@/components/myComponents/Features/Checkout/CheckoutEmpty"
import CheckoutForm from "@/components/myComponents/Features/Checkout/CheckoutForm"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowLeft, faReceipt } from "@fortawesome/free-solid-svg-icons"

export const metadata: Metadata = {
  title: "Checkout | FreshCart",
  robots: { index: false, follow: false },
}

export default async function CheckoutPage() {
  const token = await getAccessToken()
  if (!token) redirect("/login?callbackUrl=/checkout")

  const [cart, addresses] = await Promise.all([
    getUserCart(),
    getLoggedUserAddresses(),
  ])

  if (cart.status === "fail" && !/no cart/i.test(cart.message)) {
    return (
      <div className="min-h-[60vh] py-20 text-center">
        <p className="text-gray-600">We couldn’t load your cart right now.</p>
        <Link
          href="/checkout"
          className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
        >
          Try again
        </Link>
      </div>
    )
  }

  const lines = cartLinesFromResult(cart)
  if (cart.status !== "success" || lines.length === 0) return <CheckoutEmpty />

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-gray-500"
          >
            <Link href="/" className="transition hover:text-primary-600">
              Home
            </Link>
            <span aria-hidden="true" className="text-gray-300">
              /
            </span>
            <Link href="/cart" className="transition hover:text-primary-600">
              Cart
            </Link>
            <span aria-hidden="true" className="text-gray-300">
              /
            </span>
            <span aria-current="page" className="font-medium text-gray-900">
              Checkout
            </span>
          </nav>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-900">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-primary-600 to-primary-700 text-white shadow-lg shadow-primary-600/20">
                  <FontAwesomeIcon icon={faReceipt} />
                </span>
                Complete Your Order
              </h1>
              <p className="mt-2 text-gray-500">
                Review your items and complete your purchase
              </p>
            </div>
            <Link
              href="/cart"
              className="flex items-center gap-2 rounded-lg px-4 py-2 font-medium text-primary-600 transition-all hover:bg-primary-50 hover:text-primary-700"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to Cart
            </Link>
          </div>
        </div>
        <CheckoutForm
          cartId={cart.cartId}
          lines={lines}
          addresses={addresses}
        />
      </div>
    </div>
  )
}
