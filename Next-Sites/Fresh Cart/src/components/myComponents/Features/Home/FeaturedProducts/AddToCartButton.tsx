"use client"

import { useContext, useEffect, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck, faPlus, faSpinner } from "@fortawesome/free-solid-svg-icons"
import { CartContext } from "@/context/CartContext"

type Props = { productId: string; productTitle: string }

export default function AddToCartButton({ productId, productTitle }: Props) {
  const { addToCart } = useContext(CartContext)
  const [status, setStatus] = useState<"idle" | "pending" | "added">("idle")
  const pending = status === "pending"
  const added = status === "added"

  useEffect(() => {
    if (status !== "added") return
    const id = setTimeout(() => setStatus("idle"), 3000)
    return () => clearTimeout(id)
  }, [status])

  async function handleClick() {
    if (status !== "idle") return
    setStatus("pending")
    const ok = await addToCart(productId)
    setStatus(ok ? "added" : "idle")
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        aria-label={`Add ${productTitle} to cart`}
        className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition ${
          added ? "bg-primary-500" : "bg-primary-600 hover:bg-primary-700"
        } disabled:opacity-70`}
      >
        <FontAwesomeIcon
          icon={pending ? faSpinner : added ? faCheck : faPlus}
          spin={pending}
        />
      </button>
      <span role="status" className="sr-only">
        {added ? `${productTitle} added to cart` : ""}
      </span>
    </>
  )
}
