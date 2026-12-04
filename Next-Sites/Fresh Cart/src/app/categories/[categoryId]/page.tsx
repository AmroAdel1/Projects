import { Suspense } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons"
import { getSpecificCategory } from "@/api/categories/categories.api"
import PageHero from "@/components/myComponents/Shared/PageHero"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import SubcategoriesGrid from "@/components/myComponents/Features/Categories/SubcategoriesGrid"

type Props = { params: Promise<{ categoryId: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoryId } = await params
  const category = await getSpecificCategory(categoryId)
  if (!category) return { title: "Category not found | FreshCart" }

  return {
    title: `${category.name} | FreshCart`,
    description: `Browse ${category.name} subcategories and shop products at FreshCart.`,
    alternates: { canonical: `/categories/${categoryId}` },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { categoryId } = await params
  const category = await getSpecificCategory(categoryId)
  if (!category) notFound()

  return (
    <div className="min-h-screen bg-gray-50/50">
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
        title={category.name}
        description="Choose a subcategory to browse products"
        icon={
          <Image
            src={category.image}
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
        }
      />

      <div className="container mx-auto px-4 py-10">
        <Link
          href="/categories"
          className="mb-6 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-primary-600"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back to Categories</span>
        </Link>

        <Suspense
          fallback={<LoadingSpinner label="Loading subcategories..." />}
        >
          <SubcategoriesGrid category={category} />
        </Suspense>
      </div>
    </div>
  )
}
