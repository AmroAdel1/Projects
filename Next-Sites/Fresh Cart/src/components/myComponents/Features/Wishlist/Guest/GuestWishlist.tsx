"use client"

import { useContext, useEffect, useState } from "react"
import { getProductsByIds } from "@/actions/wishlists/wishlists.actions"
import { WishList } from "@/context/WishListContext"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import type { Product } from "@/types/products/products.types"
import WishlistEmpty from "../Empty/WishlistEmpty"
import WishlistItem from "../WishlistItem"
import WishlistShell from "../WishlistShell"

export default function GuestWishlist() {
  const { wishlistIds, wishlistReady } = useContext(WishList) // signed-out users have no server list, so this reads the ids from the context.
  const [byId, setById] = useState<Record<string, Product>>({})
  const [settled, setSettled] = useState<string[]>([]) // ids we've finished looking up

  // ids that still need fetching; empty once everything has loaded (or failed)
  const missing = wishlistIds.filter((id) => !byId[id] && !settled.includes(id))
  const missingKey = missing.join(",")

  useEffect(() => {
    if (!wishlistReady || missingKey === "") return
    const ids = missingKey.split(",")
    let cancelled = false

    async function loadProducts() {
      const found = await getProductsByIds(ids).catch(() => [])
      if (cancelled) return

      setById((prev) => ({
        ...prev,
        ...Object.fromEntries(found.map((product) => [product._id, product])),
      }))
      setSettled((prev) => [...prev, ...ids])
    }

    void loadProducts()

    return () => {
      cancelled = true
    }
  }, [wishlistReady, missingKey])

  const products = wishlistIds
    .map((id) => byId[id])
    .filter((p): p is Product => Boolean(p))

  if (!wishlistReady || missing.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <LoadingSpinner label="Loading wishlist..." />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <WishlistEmpty signedIn={false} />
      </div>
    )
  }

  return (
    <WishlistShell count={products.length}>
      {products.map((product) => (
        <WishlistItem
          key={product._id}
          product={product}
          initialInCart={false}
        />
      ))}
    </WishlistShell>
  )
}
