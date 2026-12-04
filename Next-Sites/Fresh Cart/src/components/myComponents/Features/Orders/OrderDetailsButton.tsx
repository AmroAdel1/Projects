"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faChevronDown } from "@fortawesome/free-solid-svg-icons"
import { useOrderDetails } from "@/context/OrderDetailsProvider"

export default function OrderDetailsButton({ orderId }: { orderId: number }) {
  const { open, toggle } = useOrderDetails()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={open}
      aria-controls={`order-${orderId}`}
      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${open ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
    >
      {open ? "Hide" : "Details"}
      <FontAwesomeIcon
        icon={faChevronDown}
        className={`text-xs transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      />
    </button>
  )
}
