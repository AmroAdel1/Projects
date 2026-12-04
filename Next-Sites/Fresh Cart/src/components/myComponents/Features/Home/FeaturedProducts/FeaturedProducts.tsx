import { getAllProducts } from "@/api/products/products.api"
import ProductGrid from "../../Products/ProductGrid"
import SectionHeading from "../SectionHeading"

export default async function FeaturedProducts() {
  const { data: products } = await getAllProducts({ limit: 20 })
  if (products.length === 0) return null

  return (
    <section aria-labelledby="featured-heading" className="py-10">
      <div className="container mx-auto">
        <SectionHeading
          id="featured-heading"
          before="Featured"
          highlight="Products"
        />
        <ProductGrid products={products} />
      </div>
    </section>
  )
}
