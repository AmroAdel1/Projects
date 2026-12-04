import {
  faArrowLeft,
  faClock,
  faCookie,
  faDatabase,
  faEnvelope,
  faLock,
  faShareNodes,
  faShieldHalved,
  faUserCheck,
  faUserShield,
} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Link from "next/link"

const cardIconStyles =
  "text-xl text-primary-600 transition-colors duration-300 group-hover:text-white"

export default function page() {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <nav className="mb-8 flex items-center gap-2 text-sm text-white/70">
            <Link
              className="transition-colors duration-200 hover:text-white"
              href="/"
            >
              Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="font-medium text-white">Privacy Policy</span>
          </nav>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 shadow-2xl ring-1 shadow-primary-900/30 ring-white/30 backdrop-blur-sm">
              <FontAwesomeIcon className="text-4xl" icon={faShieldHalved} />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Privacy Policy
              </h1>
              <p className="mt-2 text-lg text-white/80">
                Last updated: February 2026
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 rounded-3xl border border-primary-200 bg-linear-to-r from-primary-50 to-primary-100/50 p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-500 shadow-lg shadow-primary-500/25">
              <FontAwesomeIcon
                className="text-xl text-white"
                icon={faShieldHalved}
              />
            </div>
            <div>
              <h2 className="mb-2 text-lg font-bold text-primary-900">
                Your Privacy Matters
              </h2>
              <p className="leading-relaxed text-primary-800">
                This Privacy Policy describes how FreshCart collects, uses, and
                protects your personal information when you use our services. We
                are committed to ensuring that your privacy is protected.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faDatabase} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 1
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Information We Collect
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.1
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Personal Data: </strong>
                  Name, email address, phone number, and shipping address.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.2
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Payment Data: </strong>
                  Credit card information processed securely through our payment
                  providers.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.3
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Technical Data: </strong>IP
                  address, browser type, device information, and access times.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.4
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Usage Data: </strong>Pages
                  viewed, products browsed, and actions taken within our
                  platform.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faUserShield}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 2
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  How We Use Your Information
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.1
                </span>
                <p className="text-sm">To process and fulfill your orders.</p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.2
                </span>
                <p className="text-sm">
                  To send order confirmations and shipping updates.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.3
                </span>
                <p className="text-sm">
                  To provide customer support and respond to inquiries.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.4
                </span>
                <p className="text-sm">
                  To improve our products, services, and user experience.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.5
                </span>
                <p className="text-sm">
                  To send promotional communications (with your consent).
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faLock} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 3
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Data Protection
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.1
                </span>
                <p className="text-sm">
                  We implement industry-standard encryption (SSL/TLS) for all
                  data transfers.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.2
                </span>
                <p className="text-sm">
                  Payment information is processed by PCI-compliant payment
                  providers.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.3
                </span>
                <p className="text-sm">
                  We conduct regular security audits and vulnerability
                  assessments.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.4
                </span>
                <p className="text-sm">
                  Access to personal data is restricted to authorized personnel
                  only.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faShareNodes}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 4
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Information Sharing
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.1
                </span>
                <p className="text-sm">
                  We do not sell, trade, or rent your personal information to
                  third parties.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.2
                </span>
                <p className="text-sm">
                  We may share data with trusted service providers who assist in
                  our operations.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.3
                </span>
                <p className="text-sm">
                  We may disclose information when required by law or to protect
                  our rights.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faUserCheck}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 5
                </span>
                <h2 className="text-xl font-bold text-gray-900">Your Rights</h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.1
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Access: </strong>Request a
                  copy of your personal data.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.2
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Rectification: </strong>
                  Request correction of inaccurate data.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.3
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Erasure: </strong>Request
                  deletion of your personal data.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.4
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Portability: </strong>
                  Request your data in a portable format.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.5
                </span>
                <p className="text-sm">
                  <strong className="text-gray-800">Opt-out: </strong>
                  Unsubscribe from marketing communications at any time.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faCookie} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 6
                </span>
                <h2 className="text-xl font-bold text-gray-900">Cookies</h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  6.1
                </span>
                <p className="text-sm">
                  We use cookies to enhance your browsing experience and
                  remember preferences.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  6.2
                </span>
                <p className="text-sm">
                  You can control cookie settings through your browser
                  preferences.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  6.3
                </span>
                <p className="text-sm">
                  Disabling cookies may affect the functionality of certain
                  features.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faClock} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 7
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Data Retention
                </h2>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">
              We retain your personal information only for as long as necessary
              to fulfill the purposes outlined in this policy, or as required by
              law. Account data is deleted within 30 days of account closure
              upon request.
            </p>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faEnvelope} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 8
                </span>
                <h2 className="text-xl font-bold text-gray-900">Contact Us</h2>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">
              For questions about this Privacy Policy or to exercise your
              rights, contact our Data Protection Officer at{" "}
              <a
                href="mailto:privacy@freshcart.com"
                className="font-semibold text-primary-600 hover:text-primary-700 hover:underline"
              >
                privacy@freshcart.com
              </a>
            </p>
          </section>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-6 py-3 font-medium text-gray-700 transition-all duration-200 hover:bg-gray-200"
              href="/"
            >
              <FontAwesomeIcon className="text-sm" icon={faArrowLeft} />
              Back to Home
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 font-medium text-white shadow-lg shadow-primary-500/25 transition-all duration-200 hover:bg-primary-600"
              href="/terms"
            >
              View Terms of Service<span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
