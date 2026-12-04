import { Suspense } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import { notFound, redirect } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBoxOpen,
  faChevronDown,
  faFolderOpen,
  faSliders,
} from "@fortawesome/free-solid-svg-icons"
import PageHero from "@/components/myComponents/Shared/PageHero"
import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"
import ProductsResults from "@/components/myComponents/Features/Products/Search/ProductsResults"
import FiltersPanel from "@/components/myComponents/Shared/FiltersPanel"
import ActiveFilters from "@/components/myComponents/Features/Products/Search/ActiveFilters"
import {
  buildProductsUrl,
  filtersToQuery,
  hasEmptyValues,
  parseFilters,
  type RawParams,
} from "@/lib/search/productFilters"
import { CatalogContext, getCatalogContext } from "@/lib/search/catalogContext"

type Props = { searchParams: Promise<RawParams> }

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const filters = parseFilters(await searchParams)
  const { category, subcategory, brand } = await getCatalogContext(filters)
  const name =
    subcategory?.name ?? category?.name ?? brand?.name ?? "All Products"
  const refined =
    filters.minPrice !== undefined ||
    filters.maxPrice !== undefined ||
    filters.rating !== undefined ||
    filters.sort !== undefined

  return {
    title: `${name}${filters.page > 1 ? ` – Page ${filters.page}` : ""} | FreshCart`,
    description: `Shop ${name} at FreshCart: quality products at competitive prices.`,
    alternates: {
      canonical: buildProductsUrl({
        category: filters.category,
        subcategory: filters.subcategory,
        brand: filters.brand,
        page: filters.page,
      }),
    },
    // price/rating/sort combinations shouldn't be indexed
    robots: refined ? { index: false, follow: true } : undefined,
  }
}

function buildHero(ctx: CatalogContext) {
  const { category, subcategory, brand } = ctx
  const home = { label: "Home", href: "/" }
  const categories = { label: "Categories", href: "/categories" }

  if (subcategory) {
    return {
      crumbs: [
        home,
        categories,
        ...(category
          ? [{ label: category.name, href: `/categories/${category._id}` }]
          : []),
        { label: subcategory.name },
      ],
      title: subcategory.name,
      description: `Browse ${subcategory.name} products`,
      icon: <FontAwesomeIcon icon={faFolderOpen} className="text-3xl" />,
    }
  }

  if (category) {
    return {
      crumbs: [home, categories, { label: category.name }],
      title: category.name,
      description: `Browse ${category.name} products`,
      icon: (
        <Image
          src={category.image}
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 object-contain"
        />
      ),
    }
  }

  if (brand) {
    return {
      crumbs: [
        home,
        { label: "Brands", href: "/brands" },
        { label: brand.name },
      ],
      title: brand.name,
      description: `Shop ${brand.name} products`,
      icon: (
        <Image
          src={brand.image}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
      ),
    }
  }

  return {
    crumbs: [home, { label: "All Products" }],
    title: "All Products",
    description: "Explore our complete product collection",
    icon: <FontAwesomeIcon icon={faBoxOpen} className="text-3xl" />,
  }
}

export default async function ProductsPage({ searchParams }: Props) {
  const raw = await searchParams
  const filters = parseFilters(raw)
  if (hasEmptyValues(raw)) redirect(buildProductsUrl(filters))

  const ctx = await getCatalogContext(filters)
  if (
    (filters.subcategory && !ctx.subcategory) ||
    (filters.category && !ctx.category) ||
    (filters.brand && !ctx.brand)
  ) {
    notFound()
  }

  const hero = buildHero(ctx)
  const refineCount =
    (filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0) +
    (filters.rating ? 1 : 0) +
    (filters.sort ? 1 : 0)

  return (
    <div className="min-h-screen bg-gray-50/50">
      <PageHero {...hero} />

      <div className="container mx-auto px-4 py-8">
        {/* mobile: collapsible filters, no JavaScript needed */}
        <details className="group mb-6 rounded-xl border border-gray-200 bg-white lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-medium text-gray-800 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faSliders} />
              Filters
              {refineCount > 0 && (
                <span className="rounded-full bg-primary-600 px-2 py-0.5 text-xs text-white">
                  {refineCount}
                </span>
              )}
            </span>
            <FontAwesomeIcon
              icon={faChevronDown}
              className="text-sm transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="border-t border-gray-100 p-4">
            <FiltersPanel filters={filters} ctx={ctx} />
          </div>
        </details>

        <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-8">
          {/* desktop: sticky sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="mb-4 font-bold text-gray-900">Filters</h2>
              <FiltersPanel filters={filters} ctx={ctx} />
            </div>
          </aside>

          <div className="min-w-0">
            <ActiveFilters filters={filters} ctx={ctx} />

            {/* the key makes the spinner show again on every filter or page change */}
            <Suspense
              key={`${filtersToQuery(filters)}|${filters.page}`}
              fallback={<LoadingSpinner label="Loading products..." />}
            >
              <ProductsResults filters={filters} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
