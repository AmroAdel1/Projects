import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"
import { getAllCategories } from "@/api/categories/categories.api"
import SectionHeading from "../SectionHeading"

// same target as the navbar and footer category links
const categoryHref = (id: string) => `/products?category=${id}`

export default async function CategoriesSection() {
  const categories = await getAllCategories()

  if (categories.length === 0) return null

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="py-10"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          id="categories-heading"
          before="Shop By"
          highlight="Category"
          action={
            <Link
              href="/categories"
              className="flex items-center self-end font-medium text-primary-600 hover:text-primary-700 sm:self-auto"
            >
              View All Categories
              <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
            </Link>
          }
        />

        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <li key={category._id}>
              <Link
                href={categoryHref(category._id)}
                className="group block rounded-lg bg-white p-4 text-center shadow-sm transition hover:shadow-md"
              >
                <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-primary-100 transition group-hover:bg-primary-200">
                  <Image
                    src={category.image}
                    alt=""
                    width={80}
                    height={80}
                    sizes="80px"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="font-medium">{category.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
