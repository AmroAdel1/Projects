import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"
import { getAllBrands } from "@/api/brands/brands.api"
import type { Brand } from "@/types/brands/brands.types"

const sizes =
  "(min-width:1024px) 16vw, (min-width:768px) 25vw, (min-width:640px) 33vw, 50vw"

function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={`/products?brand=${brand._id}`}
      className="group block h-full rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl sm:p-5"
    >
      <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-gray-50 p-4">
        <div className="relative h-full w-full">
          <Image
            src={brand.image}
            alt=""
            fill
            sizes={sizes}
            className="object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </div>
      <h3
        title={brand.name}
        className="truncate text-center text-sm font-semibold text-gray-900 transition-colors group-hover:text-violet-600"
      >
        {brand.name}
      </h3>
      <div className="mt-1.5 flex justify-center opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="flex items-center gap-1 text-xs text-violet-600">
          View Products
          <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
        </span>
      </div>
    </Link>
  )
}

export default async function BrandsGrid() {
  const brands = await getAllBrands(100)

  if (brands.length === 0) {
    return (
      <p className="py-20 text-center text-gray-500">
        No brands are available right now.
      </p>
    )
  }

  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6">
      {brands.map((brand) => (
        <li key={brand._id} className="h-full">
          <BrandCard brand={brand} />
        </li>
      ))}
    </ul>
  )
}
