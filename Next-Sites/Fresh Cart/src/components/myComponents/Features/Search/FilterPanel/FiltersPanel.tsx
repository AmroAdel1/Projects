"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  PRICE_PRESETS,
  buildSearchUrl,
  type SearchFilters,
} from "@/lib/search/searchFilters"
import type { Facets } from "@/lib/search/searchEngine"
import CheckGroup from "./CheckGroup"
import PriceInputs from "./PriceInputs"

export type FilterState = Pick<
  SearchFilters,
  "q" | "categories" | "brands" | "minPrice" | "maxPrice" | "sort" | "view"
>
export type Option = { id: string; name: string }

type Props = {
  state: FilterState
  categories: Option[]
  brands: Option[]
  facets?: Facets
}

export default function FiltersPanel({
  state,
  categories,
  brands,
  facets,
}: Props) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  // any filter change goes back to page 1
  const go = (next: Partial<SearchFilters>) =>
    startTransition(() => {
      router.push(buildSearchUrl({ ...state, page: 1, ...next }), {
        scroll: false,
      })
    })

  const toggle = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id]

  const hasFilters =
    state.q !== "" ||
    state.categories.length > 0 ||
    state.brands.length > 0 ||
    state.minPrice !== undefined ||
    state.maxPrice !== undefined

  const presetActive = (max: number) =>
    (state.minPrice ?? 0) === 0 && state.maxPrice === max

  return (
    <div
      aria-busy={pending}
      className={`space-y-6 transition-opacity ${pending ? "opacity-60" : ""}`}
    >
      <CheckGroup
        title="Categories"
        options={categories}
        selected={state.categories}
        counts={facets?.categories}
        onToggle={(id) => go({ categories: toggle(state.categories, id) })}
      />

      <hr className="border-gray-100" />

      <div>
        <h3 className="mb-4 font-bold text-gray-900">Price Range</h3>
        <PriceInputs
          key={`${state.minPrice}-${state.maxPrice}`}
          min={state.minPrice}
          max={state.maxPrice}
          onChange={(minPrice, maxPrice) => go({ minPrice, maxPrice })}
        />
        <div className="flex flex-wrap gap-2">
          {PRICE_PRESETS.map((preset) => {
            const active = presetActive(preset.max)
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  active
                    ? go({ minPrice: undefined, maxPrice: undefined })
                    : go({ minPrice: 0, maxPrice: preset.max })
                }
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      <hr className="border-gray-100" />

      <CheckGroup
        title="Brands"
        options={brands}
        selected={state.brands}
        counts={facets?.brands}
        onToggle={(id) => go({ brands: toggle(state.brands, id) })}
      />

      {hasFilters && (
        <button
          type="button"
          onClick={() =>
            go({
              q: "",
              categories: [],
              brands: [],
              minPrice: undefined,
              maxPrice: undefined,
            })
          }
          className="w-full rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50"
        >
          Clear All Filters
        </button>
      )}
    </div>
  )
}

//Checkboxes and the sort dropdown apply instantly, so these need client JavaScript. Each interaction does a router.push, and the server page re-renders with the new URL.
