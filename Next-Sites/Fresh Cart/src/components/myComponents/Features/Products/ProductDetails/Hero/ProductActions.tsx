"use client"

import { useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBolt,
  faCartShopping,
  faCheck,
  faHeart as faHeartSolid,
  faShareNodes,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons"
import { faHeart } from "@fortawesome/free-regular-svg-icons"
import { CartContext } from "@/context/CartContext"
import { WishList } from "@/context/WishListContext"

type Props = {
  id: string
  title: string
  quantity: number
  inStock: boolean
}

export default function ProductActions({
  id,
  title,
  quantity,
  inStock,
}: Props) {
  const router = useRouter()
  const { addToCart } = useContext(CartContext)
  const { isInWishlist, toggleWishlist } = useContext(WishList)
  const [adding, setAdding] = useState<"cart" | "buy" | null>(null)
  const [added, setAdded] = useState(false)
  const wishlisted = isInWishlist(id)
  const isPending = adding !== null
  const isCartPending = adding === "cart"
  const isBuyPending = adding === "buy"

  // added to cart for 3 seconds
  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 3000)
    return () => clearTimeout(timer)
  }, [added])

  async function add(kind: "cart" | "buy") {
    if (isPending || !inStock) return false // if another add already running or out of stock
    setAdding(kind)
    const ok = await addToCart(id, quantity)
    setAdding(null)
    if (ok) setAdded(true)
    return ok
  }

  async function handleBuyNow() {
    if (await add("buy")) router.push("/cart") // checkout comes later
  }

  async function handleShare() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      toast.success("Link copied")
    } catch {
      // the share sheet was dismissed
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => add("cart")}
          disabled={!inStock || isPending}
          aria-busy={isCartPending}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-medium text-white shadow-lg transition-all active:scale-[0.98] disabled:cursor-not-allowed ${
            added
              ? "bg-green-500 shadow-green-500/25"
              : "bg-primary-600 shadow-primary-600/25 hover:bg-primary-700"
          } ${!inStock ? "opacity-70" : isBuyPending ? "opacity-50" : ""}`}
        >
          <FontAwesomeIcon
            icon={isCartPending ? faSpinner : added ? faCheck : faCartShopping}
            spin={isCartPending}
          />
          {added ? "Added to Cart" : "Add to Cart"}
        </button>

        <button
          type="button"
          onClick={handleBuyNow}
          disabled={!inStock || isPending}
          aria-busy={isBuyPending}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3.5 font-medium text-white transition-all hover:bg-gray-800 active:scale-[0.98] disabled:cursor-not-allowed ${!inStock ? "opacity-70" : isCartPending ? "opacity-50" : ""}`}
        >
          <FontAwesomeIcon
            icon={isBuyPending ? faSpinner : faBolt}
            spin={isBuyPending}
          />
          Buy Now
        </button>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          type="button"
          onClick={() => toggleWishlist(id)}
          aria-pressed={wishlisted}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 font-medium transition ${
            wishlisted
              ? "border-red-200 bg-red-50 text-red-600"
              : "border-gray-200 text-gray-700 hover:border-primary-300 hover:text-primary-600"
          }`}
        >
          <FontAwesomeIcon icon={wishlisted ? faHeartSolid : faHeart} />
          {wishlisted ? "In Wishlist" : "Add to Wishlist"}
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share this product"
          className="rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-700 transition hover:border-primary-300 hover:text-primary-600"
        >
          <FontAwesomeIcon icon={faShareNodes} />
        </button>
      </div>
    </>
  )
}
