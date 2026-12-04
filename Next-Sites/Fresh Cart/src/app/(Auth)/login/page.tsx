import LoginForm from "@/components/myComponents/Features/Auth/Login/LoginForm"
import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faClock,
  faLock,
  faShieldHalved,
  faStar,
  faTruck,
  faUsers,
} from "@fortawesome/free-solid-svg-icons"
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons"

const features = [
  { icon: faTruck, label: "Free Delivery" },
  { icon: faShieldHalved, label: "Secure Payment" },
  { icon: faClock, label: "24/7 Support" },
]

const socialProviders = [
  { icon: faGoogle, label: "Google", color: "text-red-500" },
  { icon: faFacebook, label: "Facebook", color: "text-blue-600" },
]

const trustBadges = [
  { icon: faLock, label: "SSL Secured" },
  { icon: faUsers, label: "50K+ Users" },
  { icon: faStar, label: "4.9 Rating" },
]

export default function LoginPage() {
  return (
    <div className="container mx-auto px-4 py-16" id="login-section">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Hero (desktop only) */}
        <div className="hidden space-y-6 text-center lg:block">
          <div className="relative h-96 w-full overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/freshcart-hero.png"
              alt="Fresh vegetables and fruits in a shopping cart"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 0px"
              className="object-cover"
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of happy customers who trust FreshCart for their
              daily grocery needs
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              {features.map(({ icon, label }) => (
                <div key={label} className="flex items-center">
                  <FontAwesomeIcon icon={icon} className="mr-2 text-primary-600" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Login card */}
        <div className="w-full">
          <div className="rounded-2xl bg-white p-8 shadow-xl lg:p-12">
            <div className="mb-8 text-center">
              <span className="mb-4 block text-3xl font-bold text-primary-600">
                Fresh<span className="text-gray-800">Cart</span>
              </span>
              <h1 className="mb-2 text-2xl font-bold text-gray-800">
                Welcome Back!
              </h1>
              <p className="text-gray-600">
                Sign in to continue your fresh shopping experience
              </p>
            </div>

            <div className="mb-6 space-y-3">
              {socialProviders.map(({ icon, label, color }) => (
                <button
                  key={label}
                  type="button"
                  className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-gray-200 px-4 py-3 transition-all duration-200 hover:border-primary-300 hover:bg-primary-50"
                >
                  <FontAwesomeIcon icon={icon} className={`text-lg ${color}`} />
                  <span className="font-medium text-gray-700">
                    Continue with {label}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative my-6 flex justify-center text-sm">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <span className="relative bg-white px-4 font-medium text-gray-500">
                OR CONTINUE WITH EMAIL
              </span>
            </div>

            <LoginForm />

            <div className="mt-8 border-t border-gray-100 pt-6 text-center">
              <p className="text-gray-600">
                New to FreshCart?
                <Link
                  href="/register"
                  className="ms-2 font-semibold text-primary-600 hover:text-primary-700"
                >
                  Create an account
                </Link>
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center space-x-6 text-xs text-gray-500">
              {trustBadges.map(({ icon, label }) => (
                <div key={label} className="flex items-center">
                  <FontAwesomeIcon icon={icon} className="mr-1" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}