"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faGripVertical,
  faList,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons"
import { type FilterState } from "./FilterPanel/FiltersPanel"
import { buildSearchUrl, SEARCH_SORT_OPTIONS } from "@/lib/search/searchFilters"

type Props = {
  state: FilterState
  activeCount: number
  children: React.ReactNode
}

export default function SearchToolbar({ state, activeCount, children }: Props) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  const viewClass = (active: boolean) =>
    `rounded-md p-2 transition-colors ${
      active ? "bg-primary-600 text-white" : "text-gray-500 hover:text-gray-700"
    }`

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 lg:hidden"
          >
            <FontAwesomeIcon icon={faSliders} />
            Filters
            {activeCount > 0 && (
              <span className="rounded-full bg-primary-600 px-2 py-0.5 text-xs text-white">
                {activeCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white p-1">
            <Link
              href={buildSearchUrl({ ...state, page: 1, view: "grid" })}
              scroll={false}
              aria-label="Grid view"
              aria-current={state.view === "grid" ? "true" : undefined}
              className={viewClass(state.view === "grid")}
            >
              <FontAwesomeIcon icon={faGripVertical} />
            </Link>
            <Link
              href={buildSearchUrl({ ...state, page: 1, view: "list" })}
              scroll={false}
              aria-label="List view"
              aria-current={state.view === "list" ? "true" : undefined}
              className={viewClass(state.view === "list")}
            >
              <FontAwesomeIcon icon={faList} />
            </Link>
          </div>
        </div>

        <label className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Sort by:</span>
          <select
            value={state.sort ?? ""}
            onChange={(e) =>
              router.push(
                buildSearchUrl({
                  ...state,
                  page: 1,
                  sort: e.target.value || undefined,
                }),
                { scroll: false }
              )
            }
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          >
            {SEARCH_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filters"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <aside className="absolute top-0 left-0 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-4">
              <h2 className="font-bold text-gray-900">Filters</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
              >
                <FontAwesomeIcon icon={faXmark} className="text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{children}</div>
            <div className="border-t border-gray-100 p-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl bg-primary-600 py-3 font-semibold text-white hover:bg-primary-700"
              >
                Show results
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}

//the mobile Filters drawer, the grid/list toggle and the sort dropdown.
