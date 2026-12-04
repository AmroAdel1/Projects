"use client"

import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons"
import ProductCard from "@/components/myComponents/Features/Home/FeaturedProducts/ProductCard"
import type { Product } from "@/types/products/products.types"

import "swiper/css"

const arrow =
  "flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-primary-100 hover:text-primary-600 disabled:opacity-40"

export default function SimilarProductsSlider({
  products,
}: {
  products: Product[]
}) {
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null)
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null)

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
          <h2 className="text-2xl font-bold text-gray-800">
            You May Also <span className="text-emerald-600">Like</span>
          </h2>
        </div>
        <div className="flex space-x-2">
          <button ref={setPrevEl} type="button" className={arrow}>
            <FontAwesomeIcon icon={faChevronLeft} />
            <span className="sr-only">Previous</span>
          </button>
          <button ref={setNextEl} type="button" className={arrow}>
            <FontAwesomeIcon icon={faChevronRight} />
            <span className="sr-only">Next</span>
          </button>
        </div>
      </div>

      {/* the padding leaves room for the card hover shadow */}
      <Swiper
        modules={[Navigation]}
        spaceBetween={16}
        slidesPerView={1.4}
        breakpoints={{
          480: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4.2 },
          1280: { slidesPerView: 5 },
        }}
        navigation={prevEl && nextEl ? { prevEl, nextEl } : false}
        className="px-1 pt-1 pb-6"
      >
        {products.map((product) => (
          <SwiperSlide key={product._id} className="h-auto">
            <div className="h-full">
              <ProductCard product={product} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}
