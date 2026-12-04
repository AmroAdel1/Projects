import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"
import Reveal from "@/components/myComponents/Shared/Reveal"
import { promos } from "@/components/myComponents/Features/Home/data/home"

export default function PromoBanners() {
  return (
    <section aria-labelledby="promos-heading" className="overflow-x-clip py-10">
      <h2 id="promos-heading" className="sr-only">
        Special offers
      </h2>

      <div className="container mx-auto">
        <div className="grid gap-6 md:grid-cols-2">
          {promos.map((promo, i) => (
            <Reveal
              key={promo.code}
              onScroll
              x={i === 0 ? -50 : 50}
              y={0}
              className={`relative overflow-hidden rounded-2xl bg-linear-to-br p-8 text-white ${promo.gradient}`}
            >
              {/* decorative circles */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 h-40 w-40 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-32 w-32 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/10"
              />

              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm">
                  <span aria-hidden="true">{promo.emoji}</span>
                  <span>{promo.badge}</span>
                </div>

                <h3 className="mb-2 text-2xl font-bold md:text-3xl">
                  {promo.title}
                </h3>
                <p className="mb-4 text-white/80">{promo.text}</p>

                <div className="mb-6 flex items-center gap-4">
                  <div className="text-3xl font-bold">{promo.discount}</div>
                  <div className="text-sm text-white/70">
                    Use code:{" "}
                    <span className="font-bold text-white">{promo.code}</span>
                  </div>
                </div>

                <Link
                  href={promo.href}
                  className={`inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold transition-colors hover:bg-gray-100 ${promo.buttonText}`}
                >
                  {promo.cta}
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
