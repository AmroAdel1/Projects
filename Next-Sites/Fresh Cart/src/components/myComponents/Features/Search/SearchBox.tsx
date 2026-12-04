"use client"

import { useCallback, useEffect, useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faMagnifyingGlass, faSpinner } from "@fortawesome/free-solid-svg-icons"
import { buildSearchUrl } from "@/lib/search/searchFilters"
import type { FilterState } from "./FilterPanel/FiltersPanel"

const MIN_LIVE_CHARS = 3
const LIVE_DELAY_MS = 400

export default function SearchBox({ state }: { state: FilterState }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [value, setValue] = useState(state.q)
  const lastApplied = useRef(state.q)

  const apply = useCallback(
    (next: string) => {
      if (next === lastApplied.current) return
      lastApplied.current = next
      startTransition(() => {
        // replace, so typing doesn't fill the back-button history
        router.replace(buildSearchUrl({ ...state, q: next, page: 1 }), {
          scroll: false,
        })
      })
    },
    [router, state]
  )

  // live search: debounce, and only for 3+ characters (or an emptied box)
  useEffect(() => {
    const trimmed = value.trim()
    if (trimmed.length > 0 && trimmed.length < MIN_LIVE_CHARS) return
    const id = setTimeout(() => apply(trimmed), LIVE_DELAY_MS)
    return () => clearTimeout(id)
  }, [value, apply])

  // the URL changed from elsewhere (chip removed, Clear all, navbar search)
  useEffect(() => {
    if (state.q === lastApplied.current) return
    lastApplied.current = state.q
    setValue(state.q)
  }, [state.q])

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        apply(value.trim())
      }}
      className="max-w-2xl"
    >
      <div className="relative">
        <FontAwesomeIcon
          icon={faMagnifyingGlass}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
        />
        <label htmlFor="search-q" className="sr-only">
          Search products
        </label>
        <input
          id="search-q"
          type="text"
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search for products..."
          className="w-full rounded-xl border border-gray-200 py-3 pr-12 pl-12 text-lg transition-all outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
        />
        {pending && (
          <FontAwesomeIcon
            icon={faSpinner}
            spin
            className="absolute top-1/2 right-4 -translate-y-1/2 text-primary-600"
          />
        )}
      </div>
    </form>
  )
}

// results appear once there are at least 3 characters, 400 ms after you stop typing. Enter searches at any length, and clearing the box shows everything.
