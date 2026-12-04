"use client"

import type { ReactNode } from "react"
import { useOrderDetails } from "@/context/OrderDetailsProvider"

export default function OrderCardFrame({ children }: { children: ReactNode }) {
  const { open } = useOrderDetails()

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${open ? "border-primary-200 shadow-lg shadow-primary-100/50" : "border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md"}`}
    >
      {children}
    </article>
  )
}
