import Link from "next/link"
import Image from "next/image"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons"
import FooterAccountLinks from "./FooterAccountLinks"
import FooterFeatures from "./FooterFeatures"
import { columns, socials } from "./data/footerData"

export default function Footer() {
  return (
    <>
      <FooterFeatures />

      <footer id="footer" className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <Link href="/" className="mb-6 inline-block">
                <div className="inline-block rounded-lg bg-white px-4 py-2">
                  <Image
                    src="/freshcart-logo.svg"
                    alt="FreshCart Logo"
                    width={160}
                    height={31}
                    className="h-8 w-auto"
                  />
                </div>
              </Link>

              <p className="mb-6 text-sm leading-relaxed text-gray-400">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              <div className="mb-6 space-y-3">
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-primary-400"
                >
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-primary-500"
                  />
                  <span>+1 (800) 123-4567</span>
                </a>
                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-3 text-sm text-gray-400 transition-colors hover:text-primary-400"
                >
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-primary-500"
                  />
                  <span>support@freshcart.com</span>
                </a>
                <div className="flex items-start gap-3 text-sm text-gray-400">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="mt-0.5 text-primary-500"
                  />
                  <span>123 Commerce Street, New York, NY 10001</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-400 transition-colors hover:bg-primary-600 hover:text-white"
                  >
                    <FontAwesomeIcon icon={s.icon} />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div key={col.title} className="lg:col-span-2">
                <h3 className="mb-5 text-lg font-semibold">{col.title}</h3>
                <ul className="space-y-3">
                  {col.title === "Account" ? (
                    <FooterAccountLinks links={col.links} />
                  ) : (
                    col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm text-gray-400 transition-colors hover:text-primary-400"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <p className="text-center text-sm text-gray-500 md:text-left">
                © {new Date().getFullYear()} FreshCart. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                {["Visa", "Mastercard", "PayPal"].map((name) => (
                  <div
                    key={name}
                    className="flex items-center gap-2 text-sm text-gray-500"
                  >
                    <FontAwesomeIcon icon={faCreditCard} />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
