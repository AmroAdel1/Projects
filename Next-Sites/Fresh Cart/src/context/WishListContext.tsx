"use client"

import {
  createContext,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { useSession } from "next-auth/react"
import { toast } from "react-toastify"
import {
  addProductToWishlist,
  getUserWishlist,
  removeProductFromWishlist,
} from "@/actions/wishlists/wishlists.actions"

const STORAGE_KEY = "freshcart:wishlist"

function readGuestIds(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]")
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : []
  } catch {
    return []
  }
}

function writeGuestIds(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // storage unavailable (private mode): the list just won't persist
  }
}

interface WishListContextValues {
  wishlistIds: string[]
  numOfWishListItems: number
  wishlistReady: boolean
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (productId: string) => Promise<boolean>
}

export const WishList = createContext<WishListContextValues>({
  wishlistIds: [],
  numOfWishListItems: 0,
  wishlistReady: false,
  isInWishlist: () => false,
  toggleWishlist: async () => false,
})

export default function WishListContextProvider({
  children,
}: {
  children: ReactNode
}) {
  const { status } = useSession()
  const [ids, setIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const idsRef = useRef<string[]>([])

  // keeps the ref and the state in step, so rapid clicks never read stale ids
  const commit = useCallback((next: string[]) => {
    idsRef.current = next
    setIds(next)
  }, [])

  // load the saved ids once we know whether the visitor is signed in
  useEffect(() => {
    if (status === "loading") return
    let cancelled = false

    async function hydrate() {
      if (status !== "authenticated") {
        commit(readGuestIds())
        setReady(true)
        return
      }

      // signed in: move anything saved as a guest onto the account first
      const guestIds = readGuestIds()
      let serverIds: string[] | null = null
      let allMerged = true
      for (const id of guestIds) {
        const result = await addProductToWishlist(id)
        if (result.status === "success") serverIds = result.data
        else allMerged = false
      }
      if (guestIds.length > 0 && allMerged) {
        writeGuestIds([])
        toast.info("Your wishlist items have been saved!", {
          toastId: "wishlist-saved",
        })
      }

      if (serverIds === null) {
        const result = await getUserWishlist()
        serverIds =
          result.status === "success" ? result.data.map((p) => p._id) : []
      }

      if (!cancelled) {
        commit(serverIds)
        setReady(true)
      }
    }

    hydrate()
    return () => {
      cancelled = true
    }
  }, [status, commit])

  // keep several tabs in step while signed out
  useEffect(() => {
    if (status === "authenticated") return
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) commit(readGuestIds())
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [status, commit])

  async function toggleWishlist(productId: string) {
    const before = idsRef.current
    const has = before.includes(productId)
    const optimistic = has
      ? before.filter((id) => id !== productId)
      : [...before, productId]
    commit(optimistic) // instant feedback, no toast

    if (status !== "authenticated") {
      writeGuestIds(optimistic)
      return true
    }

    const result = has
      ? await removeProductFromWishlist(productId)
      : await addProductToWishlist(productId)

    if (result.status === "success") {
      commit(result.data) // the server's list is the truth
      return true
    }
    commit(before)
    toast.error(result.message) // only failures interrupt the user
    return false
  }

  const value: WishListContextValues = {
    wishlistIds: ids,
    numOfWishListItems: ids.length,
    wishlistReady: ready,
    isInWishlist: (productId) => ids.includes(productId),
    toggleWishlist,
  }

  return <WishList.Provider value={value}>{children}</WishList.Provider>
}
