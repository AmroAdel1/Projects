import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope } from "@fortawesome/free-solid-svg-icons"
import Reveal from "@/components/myComponents/Shared/Reveal"
import {
  appStores,
  newsletterPerks,
} from "@/components/myComponents/Features/Home/data/home"
import NewsletterForm from "./NewsletterForm"

export default function NewsletterSection() {
  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-linear-to-b from-white to-gray-50 py-16"
    >
      <div className="container mx-auto">
        <Reveal
          onScroll
          className="relative overflow-hidden rounded-[2.5rem] border border-emerald-100/50 bg-linear-to-br from-emerald-50 via-white to-teal-50 shadow-2xl shadow-emerald-500/10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-80 w-80 translate-x-1/4 -translate-y-1/2 rounded-full bg-linear-to-br from-emerald-200/40 to-transparent blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 -translate-x-1/4 translate-y-1/2 rounded-full bg-linear-to-tr from-teal-200/30 to-transparent blur-3xl"
          />

          <div className="relative grid gap-8 p-8 lg:grid-cols-5 lg:p-14">
            {/* Left: signup */}
            <div className="space-y-6 lg:col-span-3">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/30">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-xl text-white"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-wide text-emerald-600 uppercase">
                    Newsletter
                  </p>
                  <p className="text-xs text-gray-500">50,000+ subscribers</p>
                </div>
              </div>

              <div>
                <h2
                  id="newsletter-heading"
                  className="text-3xl leading-snug font-bold text-gray-900 lg:text-4xl"
                >
                  Get the Freshest Updates{" "}
                  <span className="text-emerald-600">Delivered Free</span>
                </h2>
                <p className="mt-3 text-lg text-gray-500">
                  Weekly recipes, seasonal offers &amp; exclusive member perks.
                </p>
              </div>

              <ul className="flex flex-wrap gap-3">
                {newsletterPerks.map((perk) => (
                  <li
                    key={perk.label}
                    className="flex items-center gap-2.5 rounded-full border border-emerald-100 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-sm"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100">
                      <FontAwesomeIcon
                        icon={perk.icon}
                        className="text-xs text-emerald-600"
                      />
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      {perk.label}
                    </span>
                  </li>
                ))}
              </ul>

              <NewsletterForm />
            </div>

            {/* Right: mobile app */}
            <div className="lg:col-span-2 lg:border-l lg:border-emerald-100 lg:pl-8">
              <div className="flex h-full flex-col justify-center">
                <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-gray-900 to-gray-800 p-8 text-white">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 right-0 h-32 w-32 rounded-full bg-emerald-500/20 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-teal-500/20 blur-2xl"
                  />

                  <div className="relative space-y-5">
                    <div className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                      📱 MOBILE APP
                    </div>
                    <h3 className="text-2xl leading-tight font-bold">
                      Shop Faster on Our App
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-400">
                      Get app-exclusive deals &amp; 15% off your first order.
                    </p>

                    <div className="flex flex-col gap-3 pt-2">
                      {appStores.map((store) => (
                        <a
                          key={store.name}
                          href={store.href}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm transition-all hover:scale-[1.02] hover:bg-white/15"
                        >
                          <FontAwesomeIcon
                            icon={store.icon}
                            className="text-xl"
                          />
                          <div className="text-left">
                            <div className="text-[10px] tracking-wide text-gray-400 uppercase">
                              {store.small}
                            </div>
                            <div className="-mt-0.5 text-sm font-semibold">
                              {store.name}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-2 text-sm">
                      <span aria-hidden="true" className="text-yellow-400">
                        ★★★★★
                      </span>
                      <span className="text-gray-400">
                        4.9 • 100K+ downloads
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
