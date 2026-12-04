import {
  faArrowLeft,
  faCreditCard,
  faEnvelope,
  faFileContract,
  faHandshake,
  faIdCard,
  faRotateLeft,
  faScaleBalanced,
  faTruck,
  faUserCheck,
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
            <span className="font-medium text-white">Terms of Service</span>
          </nav>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 shadow-2xl ring-1 shadow-primary-900/30 ring-white/30 backdrop-blur-sm">
              <FontAwesomeIcon
                aria-hidden="true"
                className="text-4xl"
                icon={faFileContract}
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Terms of Service
              </h1>
              <p className="mt-2 text-lg text-white/80">
                Last updated: February 2026
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 rounded-3xl border border-amber-200 bg-linear-to-r from-amber-50 to-amber-100/50 p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500 shadow-lg shadow-amber-500/25">
              <FontAwesomeIcon
                aria-hidden="true"
                className="text-xl text-white"
                icon={faFileContract}
              />
            </div>
            <div>
              <h2 className="mb-2 text-lg font-bold text-amber-900">
                Important Notice
              </h2>
              <p className="leading-relaxed text-amber-800">
                By accessing and using FreshCart, you accept and agree to be
                bound by the terms and provisions of this agreement. Please read
                these terms carefully before using our services.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faHandshake}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 1
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Acceptance of Terms
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.1
                </span>
                <p className="text-sm">
                  By accessing or using the Service, you acknowledge that you
                  have read, understood, and agree to be bound by these Terms.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.2
                </span>
                <p className="text-sm">
                  If you do not agree to these Terms, you must not access or use
                  the Service.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  1.3
                </span>
                <p className="text-sm">
                  We reserve the right to modify these Terms at any time, and
                  such modifications shall be effective immediately upon
                  posting.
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
                  Article 2
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  User Eligibility
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.1
                </span>
                <p className="text-sm">
                  The Service is intended for users who are at least eighteen
                  (18) years of age.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.2
                </span>
                <p className="text-sm">
                  By using the Service, you represent and warrant that you are
                  of legal age to form a binding contract.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  2.3
                </span>
                <p className="text-sm">
                  If you are accessing the Service on behalf of a legal entity,
                  you represent that you have the authority to bind such entity.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faIdCard} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 3
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Account Registration
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.1
                </span>
                <p className="text-sm">
                  You may be required to create an account to access certain
                  features of the Service.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.2
                </span>
                <p className="text-sm">
                  You agree to provide accurate, current, and complete
                  information during registration.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.3
                </span>
                <p className="text-sm">
                  You are solely responsible for maintaining the confidentiality
                  of your account credentials.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  3.4
                </span>
                <p className="text-sm">
                  You agree to notify us immediately of any unauthorized use of
                  your account.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faCreditCard}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 4
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Orders and Payments
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.1
                </span>
                <p className="text-sm">
                  All orders placed through the Service are subject to
                  acceptance and availability.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.2
                </span>
                <p className="text-sm">
                  Prices are subject to change without notice prior to order
                  confirmation.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.3
                </span>
                <p className="text-sm">
                  Payment must be made in full at the time of purchase through
                  approved payment methods.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  4.4
                </span>
                <p className="text-sm">
                  We reserve the right to refuse or cancel any order at our sole
                  discretion.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon className={cardIconStyles} icon={faTruck} />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 5
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Shipping and Delivery
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.1
                </span>
                <p className="text-sm">
                  Shipping times are estimates only and are not guaranteed.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.2
                </span>
                <p className="text-sm">
                  Risk of loss and title for items purchased pass to you upon
                  delivery to the carrier.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  5.3
                </span>
                <p className="text-sm">
                  We are not responsible for delays caused by carriers, customs,
                  or other factors beyond our control.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faRotateLeft}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 6
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Returns and Refunds
                </h2>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  6.1
                </span>
                <p className="text-sm">
                  Our return policy allows returns within 14 days of delivery
                  for most items.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  6.2
                </span>
                <p className="text-sm">
                  Products must be unused and in original packaging.
                </p>
              </div>
              <div className="flex items-start gap-3 leading-relaxed text-gray-600">
                <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                  6.3
                </span>
                <p className="text-sm">
                  Refunds will be processed within 5-7 business days after
                  receiving the returned item.
                </p>
              </div>
            </div>
          </section>
          <section className="group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
                <FontAwesomeIcon
                  className={cardIconStyles}
                  icon={faScaleBalanced}
                />
              </div>
              <div>
                <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
                  Article 7
                </span>
                <h2 className="text-xl font-bold text-gray-900">
                  Limitation of Liability
                </h2>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-600">
              To the maximum extent permitted by applicable law, FreshCart shall
              not be liable for any indirect, incidental, special,
              consequential, or punitive damages, or any loss of profits or
              revenues, whether incurred directly or indirectly.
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
              If you have any questions about these Terms, please contact us at{" "}
              <a
                href="mailto:support@freshcart.com"
                className="font-semibold text-primary-600 hover:text-primary-700 hover:underline"
              >
                support@freshcart.com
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
              href="/privacy"
            >
              View Privacy Policy<span className="text-lg">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
