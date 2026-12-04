import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"
import type { Category } from "@/types/categories/categories.types"
import { getAllCategories } from "@/api/categories/categories.api"

const sizes =
  "(min-width:1024px) 20vw, (min-width:768px) 25vw, (min-width:640px) 33vw, 50vw"

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category._id}`}
      className="group block h-full rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl sm:p-6"
    >
      <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gray-50">
        <Image
          src={category.image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <h3 className="text-center font-bold text-gray-900 transition-colors group-hover:text-primary-600">
        {category.name}
      </h3>
      <div className="mt-2 flex justify-center opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="flex items-center gap-1 text-xs text-primary-600">
          View Subcategories
          <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
        </span>
      </div>
    </Link>
  )
}

export default async function CategoriesGrid() {
  const categories = await getAllCategories(50)

  if (categories.length === 0) {
    return (
      <p className="py-20 text-center text-gray-500">
        No categories are available right now.
      </p>
    )
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
      {categories.map((category) => (
        <li key={category._id} className="h-full">
          <CategoryCard category={category} />
        </li>
      ))}
    </ul>
  )
}
