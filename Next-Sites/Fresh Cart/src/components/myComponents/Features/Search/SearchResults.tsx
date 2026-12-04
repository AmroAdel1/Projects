import Link from "next/link"
import { notFound } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons"
import {
  buildSearchUrl,
  searchQuery,
  type SearchFilters,
} from "@/lib/search/searchFilters"
import ProductCard from "@/components/myComponents/Features/Home/FeaturedProducts/ProductCard"
import Pagination from "@/components/myComponents/Shared/Pagination"
import { getSearchResult } from "@/lib/search/searchData"

export default async function SearchResults({
  filters,
}: {
  filters: SearchFilters
}) {
  const result = await getSearchResult(filters)

  if (!result.ok) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-600">
          We couldn’t load the products right now.
        </p>
        <Link
          href={buildSearchUrl(filters)}
          className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
        >
          Try again
        </Link>
      </div>
    )
  }

  if (result.total > 0 && filters.page > result.totalPages) notFound()

  if (result.items.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="text-3xl text-gray-400"
          />
        </div>
        <h3 className="mb-2 text-lg font-bold text-gray-900">
          No Products Found
        </h3>
        <p className="mb-6 text-gray-500">
          Try adjusting your search or filters to find what you&apos;re looking
          for.
        </p>
        <Link
          href={buildSearchUrl({ sort: filters.sort, view: filters.view })}
          scroll={false}
          className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Clear Filters
        </Link>
      </div>
    )
  }

  const columns =
    filters.view === "list"
      ? "grid-cols-1"
      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"

  return (
    <>
      <p role="status" className="sr-only">
        {result.total} products found
      </p>

      <ul className={`grid gap-4 ${columns}`}>
        {result.items.map((product) => (
          <li key={product._id} className="h-full">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={result.page}
        totalPages={result.totalPages}
        basePath="/search"
        query={searchQuery(filters)}
      />
    </>
  )
}
