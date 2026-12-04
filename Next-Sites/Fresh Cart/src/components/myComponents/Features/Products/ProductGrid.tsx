import type { Product } from "@/types/products/products.types"
import ProductCard from "@/components/myComponents/Features/Home/FeaturedProducts/ProductCard"

type Props = { products: Product[]; withSidebar?: boolean }

export default function ProductGrid({ products, withSidebar = false }: Props) {
  const columns = withSidebar
    ? "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
    : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"

  return (
    <ul className={`grid gap-4 sm:gap-6 ${columns}`}>
      {products.map((product) => (
        <li key={product._id} className="h-full">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
