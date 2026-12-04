import Link from "next/link"
import ContactForm from "./(components)/ContactForm"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCircleQuestion,
  faClock,
  faEnvelope,
  faHeadset,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons"
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons"

const cardIconStyles = "text-lg text-primary-600"

export default function page() {
  return (
    <>
      <div className="min-h-screen bg-gray-50/50">
        <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
          <div className="container mx-auto px-4 py-10 sm:py-14">
            <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/70">
              <Link className="transition-colors hover:text-white" href="/">
                Home
              </Link>
              <span className="text-white/40">/</span>
              <span className="font-medium text-white">Contact Us</span>
            </nav>
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 shadow-xl ring-1 ring-white/30 backdrop-blur-sm">
                <FontAwesomeIcon className="text-3xl" icon={faHeadset} />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Contact Us
                </h1>
                <p className="mt-1 text-white/80">
                  We&apos;d love to hear from you. Get in touch with our team.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-1">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                    <FontAwesomeIcon
                      className={cardIconStyles}
                      icon={faPhone}
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">Phone</h3>
                    <p className="mb-2 text-sm text-gray-500">
                      Mon-Fri from 8am to 6pm
                    </p>
                    <a
                      href="tel:+18001234567"
                      className="font-medium text-primary-600 hover:underline"
                    >
                      +1 (800) 123-4567
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                    <FontAwesomeIcon
                      className={cardIconStyles}
                      icon={faEnvelope}
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">Email</h3>
                    <p className="mb-2 text-sm text-gray-500">
                      We&apos;ll respond within 24 hours
                    </p>
                    <a
                      href="mailto:support@freshcart.com"
                      className="font-medium text-primary-600 hover:underline"
                    >
                      support@freshcart.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                    <FontAwesomeIcon
                      className={cardIconStyles}
                      icon={faLocationDot}
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">Office</h3>
                    <p className="text-sm text-gray-500">
                      123 Commerce Street
                      <br />
                      New York, NY 10001
                      <br />
                      United States
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                    <FontAwesomeIcon
                      className={cardIconStyles}
                      icon={faClock}
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      Business Hours
                    </h3>
                    <p className="text-sm text-gray-500">
                      Monday - Friday: 8am - 6pm
                      <br />
                      Saturday: 9am - 4pm
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 font-semibold text-gray-900">Follow Us</h3>
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-primary-600 hover:text-white"
                  >
                    <FontAwesomeIcon icon={faFacebookF} />
                  </a>
                  <a
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-primary-600 hover:text-white"
                  >
                    <FontAwesomeIcon icon={faTwitter} />
                  </a>
                  <a
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-primary-600 hover:text-white"
                  >
                    <FontAwesomeIcon icon={faInstagram} />
                  </a>
                  <a
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-primary-600 hover:text-white"
                  >
                    <FontAwesomeIcon icon={faLinkedinIn} />
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm lg:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                    <FontAwesomeIcon
                      className={cardIconStyles}
                      icon={faHeadset}
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Send us a Message
                    </h2>
                    <p className="text-sm text-gray-500">
                      Fill out the form and we&apos;ll get back to you
                    </p>
                  </div>
                </div>
                <ContactForm />
              </div>
              <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                    <FontAwesomeIcon
                      className="text-xl text-primary-600"
                      icon={faCircleQuestion}
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">
                      Looking for quick answers?
                    </h3>
                    <p className="mb-3 text-sm text-gray-600">
                      Check out our Help Center for frequently asked questions
                      about orders, shipping, returns, and more.
                    </p>
                    <Link
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:underline"
                      href="/help"
                    >
                      Visit Help Center →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
