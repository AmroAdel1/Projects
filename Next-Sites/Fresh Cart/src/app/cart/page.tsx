import type { Metadata } from "next"
import Link from "next/link"
import { getAccessToken } from "@/lib/tokens/getAccessToken"
import { cartLinesFromResult } from "@/lib/carts/cart"
import { getUserCart } from "@/actions/carts/carts.actions"
import CartEmpty from "@/components/myComponents/Features/Cart/Empty/CartEmpty"
import SignedInCart from "@/components/myComponents/Features/Cart/SignedInCart"
import GuestCart from "@/components/myComponents/Features/Cart/Guest/GuestCart"

export const metadata: Metadata = {
  title: "Shopping Cart | FreshCart",
  robots: { index: false, follow: false }, // private page
}

export default async function CartPage() {
  const token = await getAccessToken()
  if (!token) return <GuestCart />

  const cart = await getUserCart()

  if (cart.status === "fail") {
    // a brand-new account has no cart yet; the API answers with an error for that
    if (/no cart/i.test(cart.message)) return <CartEmpty signedIn />
    return (
      <div className="min-h-[60vh] py-20 text-center">
        <p className="text-gray-600">We couldn’t load your cart right now.</p>
        <Link
          href="/cart"
          className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
        >
          Try again
        </Link>
      </div>
    )
  }

  const lines = cartLinesFromResult(cart)
  if (lines.length === 0) return <CartEmpty signedIn />

  const cartKey = JSON.stringify(lines)
  return <SignedInCart key={cartKey} initialLines={lines} />
}

