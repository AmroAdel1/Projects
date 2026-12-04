"use client"

import { useOrderDetails } from "@/context/OrderDetailsProvider"
import type { ReactNode } from "react"

export default function OrderDetailsPanel({
  orderId,
  children,
}: {
  orderId: number
  children: ReactNode
}) {
  const { open } = useOrderDetails()

  return (
    <div
      id={`order-${orderId}`}
      className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  )
}
