"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { motion, MotionConfig, useInView } from "motion/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons"
import { heroSlides } from "@/components/myComponents/Features/Home/data/home"

import "swiper/css"
import "swiper/css/pagination"

type StaggerProps = {
  animated: boolean // only the first slide animates
  play: boolean
  delay: number
  children: React.ReactNode
}

// play = true  → fade up (with delay)
// play = false → snap back to hidden instantly, ready for the next replay
function Stagger({ animated, play, delay, children }: StaggerProps) {
  if (!animated) return <div>{children}</div>

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={
        play ? { duration: 0.5, delay, ease: "easeOut" } : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  )
}

const arrowClass =
  "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-green-500 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white hover:text-green-600 md:flex"

export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { amount: 0.4 })
  const [onFirstSlide, setOnFirstSlide] = useState(true)

  // plays on refresh, when the hero scrolls back into view,
  // and when the slider comes back around to slide 1
  const play = inView && onFirstSlide

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        aria-label="Featured offers"
        className="relative"
      >
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{ prevEl: ".hero-prev", nextEl: ".hero-next" }}
          // arriving at slide 1: start the animation as the slide slides in
          onSlideChange={(swiper) => {
            if (swiper.realIndex === 0) setOnFirstSlide(true)
          }}
          // leaving slide 1: reset only after it has fully slid away
          onSlideChangeTransitionEnd={(swiper) => {
            if (swiper.realIndex !== 0) setOnFirstSlide(false)
          }}
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={slide.title}>
              <div className="relative flex h-[400px] items-center justify-center">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="relative h-full w-full bg-linear-to-r from-green-500/90 to-green-400/50 p-4 py-20 text-white">
                  <div className="container h-full content-center">
                    <Stagger animated={i === 0} play={play} delay={0}>
                      <h2 className="mb-4 max-w-96 text-3xl font-bold text-white">
                        {slide.title}
                      </h2>
                    </Stagger>
                    <Stagger animated={i === 0} play={play} delay={0.15}>
                      <p>{slide.text}</p>
                    </Stagger>
                    <Stagger animated={i === 0} play={play} delay={0.3}>
                      <div className="mt-4">
                        <Link
                          href={slide.primary.href}
                          className="btn inline-block rounded-lg border-2 border-white/50 bg-white px-6 py-2 font-semibold text-green-500 transition-transform hover:scale-105"
                        >
                          {slide.primary.label}
                        </Link>
                        <Link
                          href={slide.secondary.href}
                          className="btn ml-2 inline-block rounded-lg border-2 border-white/50 bg-transparent px-6 py-2 font-semibold text-white transition-transform hover:scale-105"
                        >
                          {slide.secondary.label}
                        </Link>
                      </div>
                    </Stagger>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          aria-label="Previous slide"
          className={`hero-prev left-4 ${arrowClass}`}
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-lg" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className={`hero-next right-4 ${arrowClass}`}
        >
          <FontAwesomeIcon icon={faChevronRight} className="text-lg" />
        </button>
      </section>
    </MotionConfig>
  )
}
