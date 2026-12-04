import { Suspense } from "react"
import type { Metadata } from "next"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faTags } from "@fortawesome/free-solid-svg-icons"
import PageHero from "@/components/myComponents/Shared/PageHero"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import BrandsGrid from "@/components/myComponents/Features/Brands/BrandsGrid"

export const metadata: Metadata = {
  title: "Top Brands | FreshCart",
  description:
    "Shop from your favorite brands at FreshCart: electronics, fashion, home appliances and beauty.",
  alternates: { canonical: "/brands" },
}

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <PageHero
        tone="violet"
        crumbs={[{ label: "Home", href: "/" }, { label: "Brands" }]}
        title="Top Brands"
        description="Shop from your favorite brands"
        icon={<FontAwesomeIcon icon={faTags} className="text-3xl" />}
      />

      <div className="container mx-auto px-4 py-10">
        <Suspense
          fallback={<LoadingSpinner tone="violet" label="Loading brands..." />}
        >
          <BrandsGrid />
        </Suspense>
      </div>
    </div>
  )
}
