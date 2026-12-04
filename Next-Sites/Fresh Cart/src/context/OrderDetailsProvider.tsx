"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type OrderDetailsState = {
  open: boolean
  toggle: () => void
}

const OrderDetailsContext = createContext<OrderDetailsState | null>(null)

export function OrderDetailsProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const toggle = () => setOpen((isOpen) => !isOpen)

  return (
    <OrderDetailsContext.Provider value={{ open, toggle }}>
      {children}
    </OrderDetailsContext.Provider>
  )
}

// safety net
export function useOrderDetails() {
  const context = useContext(OrderDetailsContext)
  if (!context) throw new Error("Order details must be inside its provider")
  return context
}
