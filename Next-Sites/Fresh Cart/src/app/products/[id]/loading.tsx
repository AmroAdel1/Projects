import {
  ProductDetailSkeleton,
  SimilarProductsSkeleton,
} from "@/components/myComponents/Features/Products/ProductDetails/Skeleton/Skeleton"

export default function Loading() {
  return (
    <div className="bg-gray-50/50">
      <ProductDetailSkeleton />
      <SimilarProductsSkeleton />
    </div>
  )
}
