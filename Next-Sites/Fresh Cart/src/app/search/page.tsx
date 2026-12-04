import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getAllBrands } from "@/api/brands/brands.api"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import FiltersPanel from "@/components/myComponents/Features/Search/FilterPanel/FiltersPanel"
import SearchToolbar from "@/components/myComponents/Features/Search/SearchToolbar"
import ActiveSearchFilters from "@/components/myComponents/Features/Search/ActiveSearchFilters"
import SearchResults from "@/components/myComponents/Features/Search/SearchResults"
import { hasEmptyValues, type RawParams } from "@/lib/search/productFilters"
import {
  buildSearchUrl,
  parseSearchFilters,
  searchQuery,
} from "@/lib/search/searchFilters"
import { getAllCategories } from "@/api/categories/categories.api"
import SearchBox from "@/components/myComponents/Features/Search/SearchBox"
import SearchSummary from "@/components/myComponents/Features/Search/SearchSummary"
import SearchFacets from "@/components/myComponents/Features/Search/SearchFacets"

type Props = { searchParams: Promise<RawParams> }

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { q } = parseSearchFilters(await searchParams)
  return {
    title: q
      ? `Search results for “${q}” | FreshCart`
      : "Search Products | FreshCart",
    description:
      "Search FreshCart products and filter by category, brand and price.",
    robots: { index: false, follow: true }, // search result pages shouldn't be indexed
  }
}

export default async function SearchPage({ searchParams }: Props) {
  const raw = await searchParams
  const filters = parseSearchFilters(raw)
  if (hasEmptyValues(raw)) redirect(buildSearchUrl(filters))

  const [categoryList, brandList] = await Promise.all([
    getAllCategories(50),
    getAllBrands(100),
  ])
  const categories = categoryList.map((c) => ({ id: c._id, name: c.name }))
  const brands = brandList.map((b) => ({ id: b._id, name: b.name }))

  const state = {
    q: filters.q,
    categories: filters.categories,
    brands: filters.brands,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    sort: filters.sort,
    view: filters.view,
  }
  const activeCount =
    filters.categories.length +
    filters.brands.length +
    (filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0)

  // shows the spinner again on every filter, text or page change
  const resultsKey = `${searchQuery({ ...filters, view: "grid" })}|${filters.page}`

  const facetsPanel = (
    <Suspense
      fallback={
        <FiltersPanel state={state} categories={categories} brands={brands} />
      }
    >
      <SearchFacets
        filters={filters}
        state={state}
        categories={categories}
        brands={brands}
      />
    </Suspense>
  )

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="border-b border-gray-100 bg-white">
        <div className="container mx-auto px-4 py-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-sm text-gray-500"
          >
            <Link href="/" className="transition-colors hover:text-primary-600">
              Home
            </Link>
            <span aria-hidden="true" className="text-gray-300">
              /
            </span>
            <span aria-current="page" className="font-medium text-gray-900">
              Search Results
            </span>
          </nav>

          <SearchBox state={state} />

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-gray-900">
              {filters.q
                ? `Search Results for “${filters.q}”`
                : "Search Results"}
            </h1>
            <Suspense
              key={resultsKey}
              fallback={
                <p className="mt-1 text-sm text-gray-500">Searching...</p>
              }
            >
              <SearchSummary filters={filters} />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-6">
              {facetsPanel}
            </div>
          </aside>

          <main className="min-w-0 flex-1">
            <SearchToolbar state={state} activeCount={activeCount}>
              {facetsPanel}
            </SearchToolbar>
            <ActiveSearchFilters
              filters={filters}
              categories={categories}
              brands={brands}
            />

            <Suspense
              key={resultsKey}
              fallback={<LoadingSpinner label="Searching products..." />}
            >
              <SearchResults filters={filters} />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  )
}
