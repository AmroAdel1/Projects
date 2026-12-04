import { Suspense } from "react"
import type { Metadata } from "next"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons"
import PageHero from "@/components/myComponents/Shared/PageHero"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import CategoriesGrid from "@/components/myComponents/Features/Categories/CategoriesGrid"

// For SEO Purposes
export const metadata: Metadata = {
  title: "All Categories | FreshCart",
  description:
    "Browse all FreshCart product categories: fashion, electronics, home, beauty and more.",
  alternates: { canonical: "/categories" },
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
        title="All Categories"
        description="Browse our wide range of product categories"
        icon={<FontAwesomeIcon icon={faLayerGroup} className="text-3xl" />}
      />

      <div className="container mx-auto px-4 py-10">
        <Suspense fallback={<LoadingSpinner label="Loading categories..." />}>
          <CategoriesGrid />
        </Suspense>
      </div>
    </div>
  )
}
