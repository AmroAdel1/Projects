"use client"

import { useState, type ReactNode } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBox, faStar, faTruck } from "@fortawesome/free-solid-svg-icons"

type Tab = "details" | "reviews" | "shipping"

type Props = {
  reviewCount: number
  details: ReactNode
  reviews: ReactNode
  shipping: ReactNode
}

export default function TabToggleButton({
  reviewCount,
  details,
  reviews,
  shipping,
}: Props) {
  const [tab, setTab] = useState<Tab>("details")

  const tabs: { key: Tab; label: string; icon: typeof faBox }[] = [
    { key: "details", label: "Product Details", icon: faBox },
    { key: "reviews", label: `Reviews (${reviewCount})`, icon: faStar },
    { key: "shipping", label: "Shipping & Returns", icon: faTruck },
  ]

  const panels = {
    details,
    reviews,
    shipping,
  }

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <div className="border-b border-gray-200">
        <div
          role="tablist"
          aria-label="Product information"
          className="scrollbar-hide flex overflow-x-auto"
        >
          {tabs.map((t) => (
            <button
              key={t.key}
              id={`tab-${t.key}`}
              role="tab"
              type="button"
              aria-selected={tab === t.key}
              aria-controls={`panel-${t.key}`}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all duration-200 ${
                tab === t.key
                  ? "border-b-2 border-primary-600 bg-primary-50/50 text-primary-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-primary-600"
              }`}
            >
              <FontAwesomeIcon icon={t.icon} className="text-sm" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {panels[tab]}
        </div>
      </div>
    </div>
  )
}

// { key: "details" as const, label: "Product Details", icon: faBox },
