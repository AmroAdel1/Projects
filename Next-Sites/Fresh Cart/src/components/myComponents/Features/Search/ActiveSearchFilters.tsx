import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import {
  faFilter,
  faFolderOpen,
  faTag,
  faTags,
  faXmark,
} from "@fortawesome/free-solid-svg-icons"
import { buildSearchUrl, type SearchFilters } from "@/lib/search/searchFilters"
import type { Option } from "./FilterPanel/FiltersPanel"

const TONES = {
  emerald: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
  violet: "bg-violet-100 text-violet-700 hover:bg-violet-200",
  amber: "bg-amber-100 text-amber-700 hover:bg-amber-200",
} as const

type Chip = {
  key: string
  label: string
  icon: IconDefinition
  tone: keyof typeof TONES
  href: string
}

type Props = {
  filters: SearchFilters
  categories: Option[]
  brands: Option[]
}

export default function ActiveSearchFilters({
  filters,
  categories,
  brands,
}: Props) {
  const chips: Chip[] = []
  const without = (overrides: Partial<SearchFilters>) =>
    buildSearchUrl({ ...filters, page: 1, ...overrides })

  filters.categories.forEach((id) => {
    const name = categories.find((c) => c.id === id)?.name
    if (!name) return
    chips.push({
      key: `c-${id}`,
      label: name,
      icon: faFolderOpen,
      tone: "emerald",
      href: without({ categories: filters.categories.filter((x) => x !== id) }),
    })
  })

  filters.brands.forEach((id) => {
    const name = brands.find((b) => b.id === id)?.name
    if (!name) return
    chips.push({
      key: `b-${id}`,
      label: name,
      icon: faTags,
      tone: "violet",
      href: without({ brands: filters.brands.filter((x) => x !== id) }),
    })
  })

  const { minPrice, maxPrice } = filters
  if (minPrice !== undefined || maxPrice !== undefined) {
    const label =
      minPrice !== undefined && maxPrice !== undefined
        ? `${minPrice} - ${maxPrice} EGP`
        : minPrice !== undefined
          ? `From ${minPrice} EGP`
          : `Up to ${maxPrice} EGP`
    chips.push({
      key: "price",
      label,
      icon: faTag,
      tone: "amber",
      href: without({ minPrice: undefined, maxPrice: undefined }),
    })
  }

  if (chips.length === 0 && !filters.q) return null

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <span className="flex items-center gap-2 text-sm text-gray-600">
        <FontAwesomeIcon icon={faFilter} />
        Active:
      </span>

      {filters.q && (
        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
          “{filters.q}”
          <Link
            href={without({ q: "" })}
            scroll={false}
            aria-label="Remove search text"
            className="hover:text-red-500"
          >
            <FontAwesomeIcon icon={faXmark} />
          </Link>
        </span>
      )}

      {chips.map((chip) => (
        <Link
          key={chip.key}
          href={chip.href}
          scroll={false}
          aria-label={`Remove filter: ${chip.label}`}
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${TONES[chip.tone]}`}
        >
          <FontAwesomeIcon icon={chip.icon} className="text-xs" />
          {chip.label}
          <FontAwesomeIcon icon={faXmark} className="text-xs" />
        </Link>
      ))}

      <Link
        href={buildSearchUrl({
          sort: filters.sort,
          view: filters.view,
        })}
        scroll={false}
        className="text-sm text-gray-500 underline hover:text-gray-700"
      >
        Clear all
      </Link>
    </div>
  )
}
