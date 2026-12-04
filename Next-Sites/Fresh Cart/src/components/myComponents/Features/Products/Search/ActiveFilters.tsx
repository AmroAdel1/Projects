import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import {
  faFilter,
  faFolderOpen,
  faStar,
  faTag,
  faTags,
  faXmark,
} from "@fortawesome/free-solid-svg-icons"
import {
  buildProductsUrl,
  type ProductFilters,
} from "@/lib/search/productFilters"
import { CatalogContext } from "@/lib/search/catalogContext"

const TONES = {
  emerald: "bg-emerald-100 text-emerald-700 hover:bg-emerald-200",
  violet: "bg-violet-100 text-violet-700 hover:bg-violet-200",
} as const

type Chip = {
  label: string
  icon: IconDefinition
  href: string
  tone?: keyof typeof TONES
}

type Prop ={
  filters: ProductFilters
  ctx: CatalogContext
}

export default function ActiveFilters({
  filters,
  ctx,
}:Prop ) {
  const chips: Chip[] = []
  const filterUrl = (changes: Partial<ProductFilters>) =>
    buildProductsUrl({ ...filters, ...changes, page: 1 })

  if (filters.category && ctx.category) {
    chips.push({
      label: ctx.category.name,
      icon: faFolderOpen,
      href: filterUrl({ category: undefined }),
    })
  }

  if (filters.subcategory && ctx.subcategory) {
    chips.push({
      label: ctx.subcategory.name,
      icon: faFolderOpen,
      // removing a subcategory goes back up to its category
      href: filterUrl({
        subcategory: undefined,
        category: filters.category ?? ctx.categoryId,
      }),
    })
  }

  if (filters.brand && ctx.brand) {
    chips.push({
      label: ctx.brand.name,
      icon: faTags,
      tone: "violet",
      href: filterUrl({ brand: undefined }),
    })
  }

  const { minPrice, maxPrice } = filters
  if (minPrice !== undefined || maxPrice !== undefined) {
    const label =
      minPrice !== undefined && maxPrice !== undefined
        ? `EGP ${minPrice} – ${maxPrice}`
        : minPrice !== undefined
          ? `From EGP ${minPrice}`
          : `Up to EGP ${maxPrice}`
    chips.push({
      label,
      icon: faTag,
      href: filterUrl({
        minPrice: undefined,
        maxPrice: undefined,
      }),
    })
  }

  if (filters.rating) {
    chips.push({
      label: `${filters.rating}★ & up`,
      icon: faStar,
      href: filterUrl({ rating: undefined }),
    })
  }

  if (chips.length === 0) return null

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <span className="flex items-center gap-2 text-sm text-gray-600">
        <FontAwesomeIcon icon={faFilter} />
        Active Filters:
      </span>

      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={chip.href}
          aria-label={`Remove filter: ${chip.label}`}
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${TONES[chip.tone ?? "emerald"]}`}
        >
          <FontAwesomeIcon icon={chip.icon} className="text-xs" />
          {chip.label}
          <FontAwesomeIcon icon={faXmark} className="text-xs" />
        </Link>
      ))}

      <Link
        href="/products"
        className="text-sm text-gray-500 underline hover:text-gray-700"
      >
        Clear all
      </Link>
    </div>
  )
}
