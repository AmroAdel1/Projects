"use client"

import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCheck,
  faMinus,
  faPlus,
  faSpinner,
  faTrash,
} from "@fortawesome/free-solid-svg-icons"
import type { CartLine } from "@/lib/carts/cart"
import { fmt } from "@/lib/orders/pricing"

type Props = {
  line: CartLine
  busy: boolean
  onChangeCount: (productId: string, count: number) => void
  onRemove: (productId: string) => void
}

export default function CartLineItem({
  line,
  busy,
  onChangeCount,
  onRemove,
}: Props) {
  const atMax = line.stock !== undefined && line.count >= line.stock

  return (
    <li
      className={`rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-md ${busy ? "opacity-70" : ""}`}
    >
      <div className="p-4 sm:p-5">
        <div className="flex gap-4 sm:gap-6">
          <Link
            href={`/products/${line.productId}`}
            className="group relative shrink-0"
          >
            <div className="relative h-28 w-28 overflow-hidden rounded-xl border border-gray-100 bg-linear-to-br from-gray-50 via-white to-gray-100 sm:h-32 sm:w-32">
              <Image
                src={line.imageCover}
                alt={line.title}
                fill
                sizes="128px"
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="absolute -right-1 -bottom-1 flex items-center gap-1 rounded-full bg-green-500 px-2 py-0.5 text-[10px] font-semibold text-white">
              <FontAwesomeIcon icon={faCheck} className="text-[8px]" />
              In Stock
            </div>
          </Link>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="mb-3">
              <Link
                href={`/products/${line.productId}`}
                className="group/title"
              >
                <h3 className="text-base leading-relaxed font-semibold text-gray-900 transition-colors group-hover/title:text-primary-600 sm:text-lg">
                  {line.title}
                </h3>
              </Link>
              <div className="mt-2 flex items-center gap-2">
                {line.categoryName && (
                  <>
                    <span className="inline-block rounded-full bg-linear-to-r from-primary-50 to-emerald-50 px-2.5 py-1 text-xs font-medium text-primary-700">
                      {line.categoryName}
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                  </>
                )}
                <span className="text-xs text-gray-500">
                  SKU: {line.productId.slice(-6).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="mb-4 flex items-baseline gap-2">
              <span className="text-lg font-bold text-primary-600">
                {fmt(line.unitPrice)} EGP
              </span>
              <span className="text-xs text-gray-400">per unit</span>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 p-1">
                <button
                  type="button"
                  onClick={() => onChangeCount(line.productId, line.count - 1)}
                  disabled={line.count <= 1 || busy}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-500 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  <FontAwesomeIcon icon={faMinus} className="text-xs" />
                </button>
                <span className="w-12 text-center font-bold text-gray-900">
                  {line.count}
                </span>
                <button
                  type="button"
                  onClick={() => onChangeCount(line.productId, line.count + 1)}
                  disabled={atMax || busy}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm shadow-primary-600/30 transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FontAwesomeIcon icon={faPlus} className="text-xs" />
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="mb-0.5 text-xs text-gray-400">Total</p>
                  <p className="text-xl font-bold text-gray-900">
                    {fmt(line.unitPrice * line.count)}{" "}
                    <span className="text-sm font-medium text-gray-400">
                      EGP
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(line.productId)}
                  disabled={busy}
                  title="Remove item"
                  aria-label={`Remove ${line.title} from cart`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-500 transition-all duration-200 hover:border-red-500 hover:bg-red-500 hover:text-white disabled:opacity-40"
                >
                  <FontAwesomeIcon
                    icon={busy ? faSpinner : faTrash}
                    spin={busy}
                    className="text-sm"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
