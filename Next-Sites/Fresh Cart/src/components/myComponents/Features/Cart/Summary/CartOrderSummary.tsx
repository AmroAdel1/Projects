"use client"

import Link from "next/link"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBagShopping,
  faLock,
  faShieldHalved,
  faTag,
  faTruck,
} from "@fortawesome/free-solid-svg-icons"
import { fmt, SHIPPING_FEE } from "@/lib/orders/pricing"

type Props = {
  itemsLabel: string
  subtotal: number
  total: number
  freeShipping: boolean
  remaining: number
  progress: number
}

export default function CartOrderSummary({
  itemsLabel,
  subtotal,
  total,
  freeShipping,
  remaining,
  progress,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24">
      <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-white">
          <FontAwesomeIcon icon={faBagShopping} />
          Order Summary
        </h2>
        <p className="mt-1 text-sm text-primary-100">
          {itemsLabel} in your cart
        </p>
      </div>

      <div className="space-y-5 p-6">
        {freeShipping ? (
          <div className="flex items-center gap-3 rounded-xl bg-linear-to-r from-green-50 to-emerald-50 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
              <FontAwesomeIcon icon={faTruck} className="text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-green-700">Free Shipping!</p>
              <p className="text-sm text-green-600">
                You qualify for free delivery
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-linear-to-r from-orange-50 to-amber-50 p-4">
            <div className="mb-2 flex items-center gap-2">
              <FontAwesomeIcon icon={faTruck} className="text-orange-500" />
              <span className="text-sm font-medium text-gray-700">
                Add {fmt(remaining)} EGP for free shipping
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-orange-100">
              <div
                className="h-full rounded-full bg-linear-to-r from-orange-400 to-amber-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">
              {fmt(subtotal)} EGP
            </span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span
              className={`font-medium ${
                freeShipping ? "text-green-600" : "text-gray-900"
              }`}
            >
              {freeShipping ? "FREE" : `${SHIPPING_FEE} EGP`}
            </span>
          </div>
          <div className="mt-3 border-t border-dashed border-gray-200 pt-3">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <div className="text-right">
                <span className="text-2xl font-bold text-gray-900">
                  {fmt(total)}
                </span>
                <span className="ml-1 text-sm text-gray-500">EGP</span>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toast.info("Promo codes aren’t available yet")}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-gray-600 transition-all hover:border-primary-400 hover:bg-primary-50/50 hover:text-primary-600"
        >
          <FontAwesomeIcon icon={faTag} />
          <span className="text-sm font-medium">Apply Promo Code</span>
        </button>

        <Link
          href="/checkout"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4 font-semibold text-white shadow-lg shadow-primary-600/20 transition-all hover:from-primary-700 hover:to-primary-800 active:scale-[0.98]"
        >
          <FontAwesomeIcon icon={faLock} />
          <span>Secure Checkout</span>
        </Link>

        <div className="flex items-center justify-center gap-4 py-2">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <FontAwesomeIcon icon={faShieldHalved} className="text-green-500" />
            <span>Secure Payment</span>
          </div>
          <div className="h-4 w-px bg-gray-200" />
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <FontAwesomeIcon icon={faTruck} className="text-blue-500" />
            <span>Fast Delivery</span>
          </div>
        </div>

        <Link
          href="/products"
          className="block py-2 text-center text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          ← Continue Shopping
        </Link>
      </div>
    </div>
  )
}
