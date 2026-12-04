"use client"

import { useContext, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCartShopping,
  faCheck,
  faSpinner,
  faTrash,
} from "@fortawesome/free-solid-svg-icons"
import { CartContext } from "@/context/CartContext"
import { WishList } from "@/context/WishListContext"
import type { Product } from "@/types/products/products.types"

type Props = { product: Product; initialInCart: boolean }

export default function WishlistItem({ product, initialInCart }: Props) {
  const { addToCart, isInCart } = useContext(CartContext)
  const { toggleWishlist } = useContext(WishList)
  const [adding, setAdding] = useState(false)
  const [removed, setRemoved] = useState(false)

  const { _id, title, imageCover, price, priceAfterDiscount, category } =
    product
  const href = `/products/${_id}`
  const salePrice =
    priceAfterDiscount && priceAfterDiscount < price ? priceAfterDiscount : null
  const inStock = product.quantity > 0
  const inCart = initialInCart || isInCart(_id)

  async function handleAddToCart() {
    if (adding) return
    setAdding(true)
    await addToCart(_id) // errors toast inside the context
    setAdding(false)
  }

  async function handleRemove() {
    setRemoved(true) // hide the row right away
    const ok = await toggleWishlist(_id)
    if (!ok) setRemoved(false)
  }

  if (removed) return null

  const actionBase =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all md:flex-none"

  return (
    <div className="grid grid-cols-1 items-center gap-4 p-4 transition-colors hover:bg-gray-50/50 md:grid-cols-12 md:px-6 md:py-5">
      <div className="flex items-center gap-4 md:col-span-6">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50"
        >
          <Image
            src={imageCover}
            alt=""
            fill
            sizes="80px"
            className="object-contain p-2"
          />
        </Link>
        <div className="min-w-0">
          <Link
            href={href}
            className="line-clamp-2 font-medium text-gray-900 transition-colors hover:text-primary-600"
          >
            {title}
          </Link>
          <p className="mt-1 text-sm text-gray-400">{category?.name}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 md:col-span-2 md:justify-center">
        <span className="text-sm text-gray-500 md:hidden">Price:</span>
        <div className="text-right md:text-center">
          {salePrice ? (
            <>
              <div className="font-semibold text-primary-600">
                {salePrice} EGP
              </div>
              <div className="text-xs text-gray-400 line-through">
                {price} EGP
              </div>
            </>
          ) : (
            <div className="font-semibold text-gray-900">{price} EGP</div>
          )}
        </div>
      </div>

      <div className="flex md:col-span-2 md:justify-center">
        <span className="mr-2 text-sm text-gray-500 md:hidden">Status:</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
            inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`}
          />
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="flex items-center gap-2 md:col-span-2 md:justify-center">
        {inCart ? (
          <Link
            href="/cart"
            className={`${actionBase} bg-gray-100 text-gray-700 hover:bg-gray-200`}
          >
            <FontAwesomeIcon
              icon={faCheck}
              className="text-xs text-green-600"
            />
            <span className="md:hidden lg:inline">View Cart</span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!inStock || adding}
            className={`${actionBase} bg-primary-600 text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60`}
          >
            <FontAwesomeIcon
              icon={adding ? faSpinner : faCartShopping}
              spin={adding}
              className="text-xs"
            />
            <span className="md:hidden lg:inline">
              {adding ? "Adding..." : "Add to Cart"}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={handleRemove}
          title="Remove"
          aria-label={`Remove ${title} from wishlist`}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-400 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-500"
        >
          <FontAwesomeIcon icon={faTrash} className="text-sm" />
        </button>
      </div>
    </div>
  )
}
