import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowRotateLeft,
  faChevronRight,
  faHouse,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons"
import { getProduct } from "@/api/products/products.api"
import StarRating from "@/components/myComponents/Features/Home/FeaturedProducts/StarRating"
import ProductGallery from "@/components/myComponents/Features/Products/ProductDetails/Hero/ProductGallery"
import ProductPurchase from "@/components/myComponents/Features/Products/ProductDetails/Hero/ProductPurchase"
import SimilarProducts from "@/components/myComponents/Features/Products/ProductDetails/SimilarProducts/SimilarProducts"
import { SimilarProductsSkeleton } from "@/components/myComponents/Features/Products/ProductDetails/Skeleton/Skeleton"
import ProductTabs from "@/components/myComponents/Features/Products/ProductDetails/Tabs/ProductTabs"

type Props = { params: Promise<{ id: string }> }

const assurances = [
  { icon: faTruckFast, title: "Free Delivery", text: "Orders over 500 EGP" },
  { icon: faArrowRotateLeft, title: "30 Days Return", text: "Money back" },
  { icon: faShieldHalved, title: "Secure Payment", text: "100% Protected" },
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) return { title: "Product not found | FreshCart" }

  const description = (product.description ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160)
  return {
    title: `${product.title} | FreshCart`,
    description: description || `Buy ${product.title} at FreshCart.`,
    alternates: { canonical: `/products/${id}` },
    openGraph: {
      title: product.title,
      description,
      images: [{ url: product.imageCover }],
    },
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()

  const salePrice =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price
      ? product.priceAfterDiscount
      : null
  const unitPrice = salePrice ?? product.price
  const discount = salePrice
    ? Math.round(((product.price - salePrice) / product.price) * 100)
    : 0
  const stock = product.quantity ?? 0
  const subcategory = product.subcategory?.[0]
  const images = product.images?.length ? product.images : [product.imageCover]

  const chevron = (
    <FontAwesomeIcon
      icon={faChevronRight}
      className="mx-2 text-xs text-gray-400"
    />
  )
  const crumbLink =
    "flex items-center gap-1.5 text-gray-500 transition hover:text-primary-600"

  return (
    <div className="min-h-screen bg-gray-50/50">
      <nav aria-label="Breadcrumb" className="py-4">
        <div className="container mx-auto px-4">
          <ol className="flex flex-wrap items-center gap-1 text-sm">
            <li className="flex items-center">
              <Link href="/" className={crumbLink}>
                <FontAwesomeIcon icon={faHouse} className="text-xs" />
                Home
              </Link>
              {chevron}
            </li>
            {product.category && (
              <li className="flex items-center">
                <Link
                  href={`/categories/${product.category._id}`}
                  className={crumbLink}
                >
                  {product.category.name}
                </Link>
                {chevron}
              </li>
            )}
            {subcategory && (
              <li className="flex items-center">
                <Link
                  href={`/products?subcategory=${subcategory._id}`}
                  className={crumbLink}
                >
                  {subcategory.name}
                </Link>
                {chevron}
              </li>
            )}
            <li
              aria-current="page"
              className="max-w-xs truncate font-medium text-gray-900"
            >
              {product.title}
            </li>
          </ol>
        </div>
      </nav>

      <section id="product-detail" className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-8 lg:flex-row">
            <div id="product-images" className="lg:w-1/2">
              <ProductGallery images={images} title={product.title} />
            </div>

            <div id="product-info" className="lg:w-1/2">
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="mb-4 flex flex-wrap gap-2">
                  {product.category && (
                    <Link
                      href={`/categories/${product.category._id}`}
                      className="rounded-full bg-primary-50 px-3 py-1.5 text-xs text-primary-700 transition hover:bg-primary-100"
                    >
                      {product.category.name}
                    </Link>
                  )}
                  {product.brand?.name && (
                    <Link
                      href={`/products?brand=${product.brand._id}`}
                      className="rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-700 transition hover:bg-gray-200"
                    >
                      {product.brand.name}
                    </Link>
                  )}
                </div>

                <h1 className="mb-3 text-2xl font-bold text-gray-900 lg:text-3xl">
                  {product.title}
                </h1>

                <div className="mb-4 flex items-center gap-3">
                  <StarRating rating={product.ratingsAverage} />
                  <span className="text-sm text-gray-600">
                    {product.ratingsAverage} ({product.ratingsQuantity} reviews)
                  </span>
                </div>

                <div className="mb-6 flex flex-wrap items-center gap-3">
                  {salePrice ? (
                    <>
                      <span className="text-3xl font-bold text-primary-600">
                        {salePrice} EGP
                      </span>
                      <span className="text-lg text-gray-400 line-through">
                        {product.price} EGP
                      </span>
                      <span className="rounded-md bg-red-500 px-2 py-1 text-xs font-semibold text-white">
                        -{discount}%
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">
                      {product.price} EGP
                    </span>
                  )}
                </div>

                <div className="mb-6 flex items-center gap-2">
                  <span
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${
                      stock > 0
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${stock > 0 ? "bg-green-500" : "bg-red-500"}`}
                    />
                    {stock === 0
                      ? "Out of Stock"
                      : stock <= 5
                        ? `Only ${stock} left`
                        : "In Stock"}
                  </span>
                </div>

                <div className="mb-6 border-t border-gray-100 pt-5">
                  <p className="leading-relaxed whitespace-pre-line text-gray-600">
                    {product.description}
                  </p>
                </div>

                <ProductPurchase
                  id={product._id}
                  title={product.title}
                  unitPrice={unitPrice}
                  stock={stock}
                />

                <div className="border-t border-gray-100 pt-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {assurances.map((item) => (
                      <div key={item.title} className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                          <FontAwesomeIcon icon={item.icon} />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-500">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="product-details-tabs" className="py-8">
        <div className="container mx-auto px-4">
          <ProductTabs
            id={product._id}
            description={product.description ?? ""}
            categoryName={product.category?.name}
            subcategoryName={subcategory?.name}
            brandName={product.brand?.name}
            sold={product.sold}
            reviewCount={product.ratingsQuantity}
            ratingsAverage={product.ratingsAverage}
          />
        </div>
      </section>

      <Suspense fallback={<SimilarProductsSkeleton />}>
        <SimilarProducts product={product} />
      </Suspense>
    </div>
  )
}
