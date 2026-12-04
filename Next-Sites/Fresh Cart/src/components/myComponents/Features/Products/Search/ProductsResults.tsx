import Link from "next/link"
import { notFound } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons"
import type { AllProductsResponse } from "@/types/products/products.types"
import {
  filtersToQuery,
  type ProductFilters,
} from "@/lib/search/productFilters"
import ProductGrid from "../ProductGrid"
import Pagination from "@/components/myComponents/Shared/Pagination"
import { getAllProducts } from "@/api/products/products.api"

export const PRODUCTS_PER_PAGE = 40

export default async function ProductsResults({
  filters,
}: {
  filters: ProductFilters
}) {
  let response: AllProductsResponse

  try {
    response = await getAllProducts({ ...filters, limit: PRODUCTS_PER_PAGE })
  } catch (error) {
    console.error(error)
    return (
      <div className="py-20 text-center">
        <p className="text-gray-600">
          We couldn’t load the products right now.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
        >
          Try again
        </Link>
      </div>
    )
  }

  const { metadata } = response
  if (filters.page > 1 && filters.page > metadata.numberOfPages) notFound()

  // safety net: if the API ignores subcategory or rating, filter the page here
  const products = response.data.filter(
    (p) =>
      (!filters.subcategory ||
        p.subcategory?.some((s) => s._id === filters.subcategory)) &&
      (!filters.brand || p.brand?._id === filters.brand) &&
      (!filters.rating || p.ratingsAverage >= filters.rating)
  )

  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
          <FontAwesomeIcon
            icon={faBoxOpen}
            className="text-3xl text-gray-400"
          />
        </div>
        <h2 className="mb-2 text-lg font-bold text-gray-900">
          No Products Found
        </h2>
        <p className="mb-6 text-gray-500">
          No products match your current filters.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
        >
          View All Products
        </Link>
      </div>
    )
  }

  return (
    <>
      <p className="mb-6 text-sm text-gray-500">
        Showing {products.length} products
        {metadata.numberOfPages > 1 &&
          ` · Page ${metadata.currentPage} of ${metadata.numberOfPages}`}
      </p>

      <ProductGrid products={products} withSidebar />

      <Pagination
        currentPage={metadata.currentPage}
        totalPages={metadata.numberOfPages}
        basePath="/products"
        query={filtersToQuery(filters)}
      />
    </>
  )
}
