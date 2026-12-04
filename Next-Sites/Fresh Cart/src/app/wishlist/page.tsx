import type { Metadata } from "next"
import Link from "next/link"
import { getAccessToken } from "@/lib/tokens/getAccessToken"
import { getUserWishlist } from "@/actions/wishlists/wishlists.actions"
import WishlistEmpty from "@/components/myComponents/Features/Wishlist/Empty/WishlistEmpty"
import WishlistItem from "@/components/myComponents/Features/Wishlist/WishlistItem"
import { getUserCart } from "@/actions/carts/carts.actions"
import { cartProductIds } from "@/lib/carts/cart"
import WishlistShell from "@/components/myComponents/Features/Wishlist/WishlistShell"
import GuestWishlist from "@/components/myComponents/Features/Wishlist/Guest/GuestWishlist"

export const metadata: Metadata = {
  title: "My Wishlist | FreshCart",
  robots: { index: false, follow: false }, // private page
}

export default async function WishlistPage() {
  const token = await getAccessToken()
  if (!token) return <GuestWishlist />

  const [wishlist, cart] = await Promise.all([getUserWishlist(), getUserCart()])

  if (wishlist.status === "fail") {
    return (
      <div className="min-h-screen bg-gray-50/50 py-20 text-center">
        <p className="text-gray-600">
          We couldn’t load your wishlist right now.
        </p>
        <Link
          href="/wishlist"
          className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
        >
          Try again
        </Link>
      </div>
    )
  }

  const products = wishlist.data
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <WishlistEmpty signedIn />
      </div>
    )
  }

  const inCart = new Set(cartProductIds(cart))

  return (
    <WishlistShell count={products.length}>
      {products.map((product) => (
        <WishlistItem
          key={product._id}
          product={product}
          initialInCart={inCart.has(product._id)}
        />
      ))}
    </WishlistShell>
  )
}
