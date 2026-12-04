"use client"

import { useState } from "react"
import ProductActions from "./ProductActions"
import ProductQuantity from "./ProductQuantity"

type Props = { id: string; title: string; unitPrice: number; stock: number }

export default function ProductPurchase({
  id,
  title,
  unitPrice,
  stock,
}: Props) {
  const [quantity, setQuantity] = useState(1)
  const maxQty = Math.max(stock, 1)

  const clamp = (n: number) =>
    Math.min(Math.max(Number.isFinite(n) ? Math.floor(n) : 1, 1), maxQty)

  const total = (unitPrice * quantity).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

  return (
    <>
      <ProductQuantity
        quantity={quantity}
        maxQty={maxQty}
        stock={stock}
        onChange={(value) => setQuantity(clamp(value))}
      />

      <div className="mb-6 rounded-lg bg-gray-50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Total Price:</span>
          <span className="text-2xl font-bold text-primary-600">
            {total} EGP
          </span>
        </div>
      </div>

      <ProductActions
        id={id}
        title={title}
        quantity={quantity}
        inStock={stock > 0}
      />
    </>
  )
}
