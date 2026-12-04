"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import type { Swiper as SwiperInstance } from "swiper"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons"
import "swiper/css"

const arrow =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow transition hover:bg-white disabled:hidden"

export default function ProductGallery({
  images,
  title,
}: {
  images: string[]
  title: string
}) {
  const [active, setActive] = useState(0)
  const swiperRef = useRef<SwiperInstance | null>(null)
  const last = images.length - 1

  if (images.length === 0) return null

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm lg:sticky lg:top-24">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} images`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") swiperRef.current?.slidePrev()
          if (e.key === "ArrowRight") swiperRef.current?.slideNext()
        }}
        className="relative aspect-square touch-pan-y overflow-hidden rounded-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:aspect-[5/4]"
      >
        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          onSlideChange={(swiper) => setActive(swiper.activeIndex)}
          slidesPerView={1}
          speed={500}
          resistance
          resistanceRatio={0.33}
          longSwipesMs={0}
          longSwipesRatio={0.2}
          className="product-gallery-swiper h-full w-full"
        >
          {images.map((src, i) => (
            <SwiperSlide
              key={src}
              aria-hidden={i !== active}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={src}
                alt={`${title} (${i + 1} of ${images.length})`}
                fill
                priority={i === 0}
                sizes="(min-width:1024px) 50vw, 100vw"
                draggable={false}
                className="object-contain"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          disabled={active === 0}
          aria-label="Previous image"
          className={`${arrow} left-3`}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          disabled={active === last}
          aria-label="Next image"
          className={`${arrow} right-3`}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => swiperRef.current?.slideTo(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-pressed={i === active}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-white transition ${
                i === active
                  ? "border-primary-600"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
