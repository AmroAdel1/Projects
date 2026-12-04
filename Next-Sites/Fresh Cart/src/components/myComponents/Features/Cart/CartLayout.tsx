"use client"

import { useState } from "react"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCartShopping,
  faSpinner,
  faTrash,
} from "@fortawesome/free-solid-svg-icons"
import type { CartLine } from "@/lib/carts/cart"
import { FREE_SHIPPING_AT, SHIPPING_FEE } from "@/lib/orders/pricing"
import GuestSummary from "./Summary/GuestSummary"
import CartLineItem from "./CartLineItem"
import CartOrderSummary from "./Summary/CartOrderSummary"

type Props = {
  lines: CartLine[]
  signedIn: boolean
  busyId: string | null
  clearing: boolean
  onChangeCount: (productId: string, count: number) => void
  onRemove: (productId: string) => void
  onClear: () => void
}

export default function CartLayout({
  lines,
  signedIn,
  busyId,
  clearing,
  onChangeCount,
  onRemove,
  onClear,
}: Props) {
  const [confirmClear, setConfirmClear] = useState(false)
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.count, 0)
  const freeShipping = subtotal >= FREE_SHIPPING_AT
  const shipping = freeShipping ? 0 : SHIPPING_FEE
  const total = subtotal + shipping
  const remaining = FREE_SHIPPING_AT - subtotal
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100)
  const itemsLabel = `${lines.length} ${lines.length === 1 ? "item" : "items"}`

  async function handleClear() {
    await onClear()
    setConfirmClear(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-sm text-gray-500"
          >
            <Link href="/" className="transition hover:text-primary-600">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-medium text-gray-900">
              Shopping Cart
            </span>
          </nav>

          <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-900">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-r from-primary-600 to-primary-700 text-white">
              <FontAwesomeIcon icon={faCartShopping} />
            </span>
            Shopping Cart
          </h1>
          <p className="mt-2 text-gray-500">
            You have{" "}
            <span className="font-semibold text-primary-600">{itemsLabel}</span>{" "}
            in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ul className="space-y-4">
              {lines.map((line) => (
                <CartLineItem
                  key={line.productId}
                  line={line}
                  busy={busyId === line.productId}
                  onChangeCount={onChangeCount}
                  onRemove={onRemove}
                />
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-6">
              <Link
                href="/products"
                className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                <span aria-hidden="true">←</span> Continue Shopping
              </Link>
              <button
                type="button"
                disabled={clearing}
                onClick={() => setConfirmClear(true)}
                className="group flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-red-500 disabled:opacity-50"
              >
                <FontAwesomeIcon
                  icon={faTrash}
                  className="text-xs transition-transform group-hover:scale-110"
                />
                <span>Clear all items</span>
              </button>
            </div>

            {confirmClear && (
              <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="clear-cart-title"
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <button
                  type="button"
                  aria-label="Cancel clearing cart"
                  onClick={() => setConfirmClear(false)}
                  disabled={clearing}
                  className="absolute inset-0 bg-black/50"
                />
                <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                  <h2
                    id="clear-cart-title"
                    className="text-lg font-bold text-gray-900"
                  >
                    Remove all items?
                  </h2>
                  <p className="mt-2 text-sm text-gray-600">
                    This will remove every item from your cart.
                  </p>
                  <div className="mt-6 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      disabled={clearing}
                      className="rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleClear}
                      disabled={clearing}
                      className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {clearing && <FontAwesomeIcon icon={faSpinner} spin />}
                      {clearing ? "Clearing..." : "Clear cart"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            {signedIn ? (
              <CartOrderSummary
                itemsLabel={itemsLabel}
                subtotal={subtotal}
                total={total}
                freeShipping={freeShipping}
                remaining={remaining}
                progress={progress}
              />
            ) : (
              <GuestSummary count={lines.length} subtotal={subtotal} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
