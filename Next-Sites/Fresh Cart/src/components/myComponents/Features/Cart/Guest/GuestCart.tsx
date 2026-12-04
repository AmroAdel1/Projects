"use client"

import { useContext, useEffect, useState } from "react"
import { getProductsByIds } from "@/actions/wishlists/wishlists.actions"
import { CartContext } from "@/context/CartContext"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import type { CartLine } from "@/lib/carts/cart"
import type { Product } from "@/types/products/products.types"
import CartEmpty from "../Empty/CartEmpty"
import CartLayout from "../CartLayout"

export default function GuestCart() {
  const {
    guestItems,
    cartReady,
    setGuestQuantity,
    removeGuestItem,
    clearGuestCart,
  } = useContext(CartContext)
  const [byId, setById] = useState<Record<string, Product>>({})
  const [settled, setSettled] = useState<string[]>([]) // ids we've finished looking up

  const missing = guestItems
    .map((i) => i.productId)
    .filter((id) => !byId[id] && !settled.includes(id))
  const missingKey = missing.join(",")

  useEffect(() => {
    if (!cartReady || missingKey === "") return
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
  }, [cartReady, missingKey])

  if (!cartReady || missing.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <LoadingSpinner label="Loading your cart..." />
      </div>
    )
  }

  const lines: CartLine[] = guestItems.flatMap((item) => {
    const product = byId[item.productId]
    if (!product) return []
    const unitPrice =
      product.priceAfterDiscount && product.priceAfterDiscount < product.price
        ? product.priceAfterDiscount
        : product.price
    return [
      {
        productId: product._id,
        title: product.title,
        imageCover: product.imageCover,
        categoryName: product.category?.name,
        unitPrice,
        count: item.count,
        stock: product.quantity,
      },
    ]
  })

  if (lines.length === 0) return <CartEmpty signedIn={false} />

  return (
    <CartLayout
      lines={lines}
      signedIn={false}
      busyId={null}
      clearing={false}
      onChangeCount={setGuestQuantity}
      onRemove={removeGuestItem}
      onClear={clearGuestCart}
    />
  )
}
