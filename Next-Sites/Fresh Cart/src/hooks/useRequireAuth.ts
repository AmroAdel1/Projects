"use client"

import { usePathname, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { toast } from "react-toastify"

export function useRequireAuth() {
  const { status } = useSession()
  const router = useRouter()
  const pathname = usePathname()

  // true = go ahead. false = still loading, or a guest who was just sent to login.
  return function ensureSignedIn(): boolean {
    if (status === "authenticated") return true

    if (status === "unauthenticated") {
      toast.info("Please sign in to continue")
      router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`)
    }
    return false
  }
}
