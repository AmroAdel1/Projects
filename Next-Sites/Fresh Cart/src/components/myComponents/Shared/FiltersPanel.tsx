import Link from "next/link"
import {
  SORT_OPTIONS,
  buildProductsUrl,
  type ProductFilters,
} from "@/lib/search/productFilters"
import type { CatalogContext } from "@/lib/search/catalogContext"

const RATING_OPTIONS = [
  { value: "", label: "Any rating" },
  { value: "4", label: "4★ & up" },
  { value: "3", label: "3★ & up" },
  { value: "2", label: "2★ & up" },
]

type FacetProps = {
  href: string
  active: boolean
  children: React.ReactNode
}
function FacetLink({ href, active, children }: FacetProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`block rounded-lg px-3 py-1.5 text-sm transition ${
        active
          ? "bg-primary-50 font-semibold text-primary-700"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {children}
    </Link>
  )
}

type Props = { filters: ProductFilters; ctx: CatalogContext }

export default function FiltersPanel({ filters, ctx }: Props) {
  const { category, categoryId, siblings, categories, brands } = ctx
  // changing a facet keeps the other filters but goes back to page 1
  const link = (overrides: Partial<ProductFilters>) =>
    buildProductsUrl({ ...filters, page: 1, ...overrides })

  return (
    <div className="space-y-6">
      {siblings.length > 0 && (
        <section aria-labelledby="facet-subcategories">
          <h3
            id="facet-subcategories"
            className="mb-2 text-sm font-bold text-gray-900"
          >
            Subcategories
          </h3>
          <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
            <li>
              <FacetLink
                href={link({ subcategory: undefined, category: categoryId })}
                active={!filters.subcategory}
              >
                All {category?.name}
              </FacetLink>
            </li>
            {siblings.map((sub) => (
              <li key={sub._id}>
                <FacetLink
                  href={link({ subcategory: sub._id })}
                  active={filters.subcategory === sub._id}
                >
                  {sub.name}
                </FacetLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!categoryId && categories.length > 0 && (
        <section aria-labelledby="facet-categories">
          <h3
            id="facet-categories"
            className="mb-2 text-sm font-bold text-gray-900"
          >
            Categories
          </h3>
          <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
            {categories.map((c) => (
              <li key={c._id}>
                <FacetLink href={link({ category: c._id })} active={false}>
                  {c.name}
                </FacetLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      {brands.length > 0 && (
        <section aria-labelledby="facet-brands">
          <h3
            id="facet-brands"
            className="mb-2 text-sm font-bold text-gray-900"
          >
            Brands
          </h3>
          <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
            <li>
              <FacetLink
                href={link({ brand: undefined })}
                active={!filters.brand}
              >
                All brands
              </FacetLink>
            </li>
            {brands.map((b) => (
              <li key={b._id}>
                <FacetLink
                  href={link({ brand: b._id })}
                  active={filters.brand === b._id}
                >
                  {b.name}
                </FacetLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      <form action="/products" method="get" className="space-y-5">
        {filters.category && (
          <input type="hidden" name="category" value={filters.category} />
        )}
        {filters.subcategory && (
          <input type="hidden" name="subcategory" value={filters.subcategory} />
        )}
        {filters.brand && (
          <input type="hidden" name="brand" value={filters.brand} />
        )}

        <fieldset>
          <legend className="mb-2 text-sm font-bold text-gray-900">
            Price (EGP)
          </legend>
          <div className="flex items-center gap-2">
            <input
              type="number"
              name="minPrice"
              min={0}
              inputMode="numeric"
              placeholder="Min"
              aria-label="Minimum price"
              defaultValue={filters.minPrice}
              className="form-control w-full"
            />
            <span aria-hidden="true" className="text-gray-400">
              –
            </span>
            <input
              type="number"
              name="maxPrice"
              min={0}
              inputMode="numeric"
              placeholder="Max"
              aria-label="Maximum price"
              defaultValue={filters.maxPrice}
              className="form-control w-full"
            />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-bold text-gray-900">
            Rating
          </legend>
          <div className="space-y-1">
            {RATING_OPTIONS.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
              >
                <input
                  type="radio"
                  name="rating"
                  value={option.value}
                  defaultChecked={String(filters.rating ?? "") === option.value}
                  className="accent-primary-600"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="block">
          <span className="mb-2 block text-sm font-bold text-gray-900">
            Sort by
          </span>
          <select
            name="sort"
            defaultValue={filters.sort ?? ""}
            className="form-control w-full"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            Apply
          </button>
          <Link
            href={buildProductsUrl({
              category: filters.category,
              subcategory: filters.subcategory,
              brand: filters.brand,
            })}
            className="text-sm text-gray-500 underline hover:text-gray-700"
          >
            Reset
          </Link>
        </div>
      </form>
    </div>
  )
}
