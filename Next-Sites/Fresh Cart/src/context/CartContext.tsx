"use client"

import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react"
import { useSession } from "next-auth/react"
import { toast } from "react-toastify"
import {
  addProductToCart,
  getUserCart,
  updateProductCount,
} from "@/actions/carts/carts.actions"
import { cartProductIds } from "@/lib/carts/cart"

const STORAGE_KEY = "freshcart:cart"
export type GuestItem = { productId: string; count: number }

function readGuestCart(): GuestItem[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is GuestItem =>
        typeof item?.productId === "string" &&
        Number.isInteger(item?.count) &&
        item.count > 0
    )
  } catch {
    return []
  }
}

function writeGuestCart(items: GuestItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // storage unavailable: the cart just won't persist
  }
}

interface CartContextValues {
  numOfCartItems: number
  setNumOfCartItems: (num: number) => void
  cartProductIds: string[]
  cartReady: boolean
  guestItems: GuestItem[]
  isInCart: (productId: string) => boolean
  addToCart: (productId: string, quantity?: number) => Promise<boolean>
  replaceCart: (count: number, ids: string[]) => void
  setGuestQuantity: (productId: string, count: number) => void
  removeGuestItem: (productId: string) => void
  clearGuestCart: () => void
}

export const CartContext = createContext<CartContextValues>({
  numOfCartItems: 0,
  setNumOfCartItems: () => {},
  cartProductIds: [],
  cartReady: false,
  guestItems: [],
  isInCart: () => false,
  addToCart: async () => false,
  replaceCart: () => {},
  setGuestQuantity: () => {},
  removeGuestItem: () => {},
  clearGuestCart: () => {},
})

export default function CartContextProvider({
  children,
}: {
  children: ReactNode
}) {
  const { status } = useSession()
  const [numOfCartItems, setNumOfCartItems] = useState(0)
  const [ids, setIds] = useState<string[]>([])
  const [guestItems, setGuestItems] = useState<GuestItem[]>([])
  const [ready, setReady] = useState(false)

  const applyGuest = useCallback((items: GuestItem[]) => {
    setGuestItems(items)
    setIds(items.map((i) => i.productId))
    setNumOfCartItems(items.length)
  }, [])

  const replaceCart = useCallback((count: number, nextIds: string[]) => {
    setNumOfCartItems(count)
    setIds(nextIds)
  }, [])

  useEffect(() => {
    if (status === "loading") return
    let cancelled = false

    async function hydrate() {
      if (status !== "authenticated") {
        applyGuest(readGuestCart())
        setReady(true)
        return
      }

      // signed in: move the guest cart onto the account first
      const items = readGuestCart()
      let merged = true
      for (const item of items) {
        const added = await addProductToCart(item.productId)
        if (added.status !== "success") {
          merged = false
          continue
        }
        // assumes updateProductCount(productId, count); adjust if yours differs
        if (item.count > 1) await updateProductCount(item.productId, item.count)
      }
      if (items.length > 0 && merged) {
        writeGuestCart([])
        toast.info("Your cart items have been saved!", {
          toastId: "cart-saved",
        })
      }

      const cart = await getUserCart()
      if (cancelled) return
      setGuestItems([])
      if (cart.status === "success") {
        replaceCart(cart.numOfCartItems, cartProductIds(cart))
      } else {
        replaceCart(0, [])
      }
      setReady(true)
    }

    hydrate()
    return () => {
      cancelled = true
    }
  }, [status, applyGuest, replaceCart])

  // keep several tabs in step while signed out
  useEffect(() => {
    if (status === "authenticated") return
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) applyGuest(readGuestCart())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [status, applyGuest])

  async function addToCart(productId: string, quantity = 1) {
    if (status === "authenticated") {
      const added = await addProductToCart(productId)
      if (added.status !== "success") {
        toast.error(added.message)
        return false
      }

      let latest = added
      if (quantity > 1) {
        const updated = await updateProductCount(productId, quantity)
        if (updated.status === "success") latest = updated
        else toast.error(updated.message)
      }

      setNumOfCartItems(latest.numOfCartItems)
      setIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]))
      return true
    }

    const items = readGuestCart()
    const next = items.some((item) => item.productId === productId)
      ? items.map((item) =>
          item.productId === productId
            ? { ...item, count: Math.min(item.count + quantity, 999) }
            : item
        )
      : [...items, { productId, count: quantity }]

    writeGuestCart(next)
    applyGuest(next)
    return true
  }

  function setGuestQuantity(productId: string, count: number) {
    const next = readGuestCart().map((item) =>
      item.productId === productId
        ? { ...item, count: Math.min(Math.max(count, 1), 999) }
        : item
    )
    writeGuestCart(next)
    applyGuest(next)
  }

  function removeGuestItem(productId: string) {
    const next = readGuestCart().filter((item) => item.productId !== productId)
    writeGuestCart(next)
    applyGuest(next)
  }

  function clearGuestCart() {
    writeGuestCart([])
    applyGuest([])
  }

  const value: CartContextValues = {
    numOfCartItems,
    setNumOfCartItems,
    cartProductIds: ids,
    cartReady: ready,
    guestItems,
    isInCart: (productId) => ids.includes(productId),
    addToCart,
    replaceCart,
    setGuestQuantity,
    removeGuestItem,
    clearGuestCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
