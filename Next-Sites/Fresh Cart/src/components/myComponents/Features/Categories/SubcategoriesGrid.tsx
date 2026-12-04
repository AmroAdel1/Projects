import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight, faFolderOpen } from "@fortawesome/free-solid-svg-icons"
import { getAllSubCategoriesOnCategory } from "@/api/categories/subcategories.api"
import type { Category } from "@/types/categories/categories.types"

export default async function SubcategoriesGrid({
  category,
}: {
  category: Category
}) {
  const subcategories = await getAllSubCategoriesOnCategory(category._id)
  const count = subcategories.length

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-gray-900">
          {count} {count === 1 ? "Subcategory" : "Subcategories"} in{" "}
          {category.name}
        </h2>
        <Link
          href={`/products?category=${category._id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          View all {category.name} products
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </Link>
      </div>

      {count === 0 ? (
        <p className="py-16 text-center text-gray-500">
          No subcategories yet. You can still browse everything in{" "}
          {category.name} above.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {subcategories.map((sub) => (
            <li key={sub._id} className="h-full">
              <Link
                href={`/products?subcategory=${sub._id}`}
                className="group block h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                  <FontAwesomeIcon
                    icon={faFolderOpen}
                    className="text-2xl text-primary-600"
                  />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-primary-600">
                  {sub.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-primary-600 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span>Browse Products</span>
                  <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
