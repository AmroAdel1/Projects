"use client"

import { useContext, useState } from "react"
import { toast } from "react-toastify"
import {
  clearProductsFromCart,
  deleteProductFromCart,
  updateProductCount,
} from "@/actions/carts/carts.actions"
import { CartContext } from "@/context/CartContext"
import { cartLinesFromResult, type CartLine } from "@/lib/carts/cart"
import type { CartActionResult } from "@/types/carts/carts.types"
import CartEmpty from "./Empty/CartEmpty"
import CartLayout from "./CartLayout"

export default function SignedInCart({
  initialLines,
}: {
  initialLines: CartLine[]
}) {
  const { replaceCart } = useContext(CartContext)
  const [lines, setLines] = useState(initialLines)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [clearing, setClearing] = useState(false)

  // applies a server result; false means it failed (and toasts why)
  function apply(result: CartActionResult) {
    if (result.status !== "success") {
      toast.error(result.message)
      return false
    }
    const next = cartLinesFromResult(result)
    setLines(next)
    replaceCart(
      result.numOfCartItems,
      next.map((l) => l.productId)
    )
    return true
  }

  async function handleChangeCount(productId: string, count: number) {
    const before = lines
    setBusyId(productId)
    setLines((prev) =>
      prev.map((l) => (l.productId === productId ? { ...l, count } : l))
    )
    if (!apply(await updateProductCount(productId, count))) setLines(before)
    setBusyId(null)
  }

  async function handleRemove(productId: string) {
    setBusyId(productId)
    apply(await deleteProductFromCart(productId))
    setBusyId(null)
  }

  async function handleClear() {
    setClearing(true)
    const result = await clearProductsFromCart()
    if (result.status === "success") {
      setLines([])
      replaceCart(0, [])
    } else {
      toast.error(result.message)
    }
    setClearing(false)
  }

  if (lines.length === 0) return <CartEmpty signedIn />

  return (
    <CartLayout
      lines={lines}
      signedIn
      busyId={busyId}
      clearing={clearing}
      onChangeCount={handleChangeCount}
      onRemove={handleRemove}
      onClear={handleClear}
    />
  )
}
