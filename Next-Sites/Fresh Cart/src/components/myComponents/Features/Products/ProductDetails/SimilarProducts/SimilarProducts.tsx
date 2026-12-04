import { getAllProductsCatalog } from "@/api/products/products.api"
import type { Product } from "@/types/products/products.types"
import SimilarProductsSlider from "./SimilarProductsSlider"

export default async function SimilarProducts({
  product,
}: {
  product: Product
}) {
  const all = await getAllProductsCatalog().catch(() => [])
  const subIds = new Set((product.subcategory ?? []).map((s) => s._id))
  const similar = all
    .filter(
      (p) => p._id !== product._id && p.category?._id === product.category?._id // Excludes current product and keeps products in same category
    )
    // same subcategory first
    .sort(
      (a, b) =>
        Number(b.subcategory?.some((s) => subIds.has(s._id)) ?? false) - // products that share one of current product’s subcategories first.
        Number(a.subcategory?.some((s) => subIds.has(s._id)) ?? false)
    )
    .slice(0, 12)

  if (similar.length === 0) return null

  return (
    <section id="similar-products" className="py-10">
      <div className="container mx-auto px-4">
        <SimilarProductsSlider products={similar} />
      </div>
    </section>
  )
}
