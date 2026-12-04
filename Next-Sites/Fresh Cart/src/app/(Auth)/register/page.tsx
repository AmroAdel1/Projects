import RegisterForm from "@/components/myComponents/Features/Auth/Register/RegisterForm"
import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faShieldHalved,
  faStar,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons"
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons"

const benefits = [
  {
    icon: faStar,
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
  },
  {
    icon: faTruckFast,
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas",
  },
  {
    icon: faShieldHalved,
    title: "Secure Shopping",
    description: "Your data and payments are completely secure",
  },
]

const socialProviders = [
  { icon: faGoogle, label: "Google", color: "text-red-600" },
  { icon: faFacebook, label: "Facebook", color: "text-blue-600" },
]

const RATING = 5

export default function RegisterPage() {
  return (
    <main className="py-10">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 p-4 lg:grid-cols-2">
        {/* Left: intro */}
        <div>
          <h1 className="text-4xl font-bold">
            Welcome to <span className="text-primary-600">FreshCart</span>
          </h1>
          <p className="mt-2 mb-4 text-xl">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <ul className="my-8 space-y-6">
            {benefits.map(({ icon, title, description }) => (
              <li key={title} className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-200 text-lg text-primary-600">
                  <FontAwesomeIcon icon={icon} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{title}</h2>
                  <p className="text-gray-600">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-md bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-4">
              <Image
                src="/review-author.webp"
                alt="Sarah Johnson"
                width={48}
                height={48}
                className="size-12 rounded-full object-cover"
              />
              <div>
                <h3>Sarah Johnson</h3>
                <div
                  className="flex text-yellow-300"
                  role="img"
                  aria-label={`${RATING} out of 5 stars`}
                >
                  {Array.from({ length: RATING }, (_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} />
                  ))}
                </div>
              </div>
            </div>
            <blockquote>
              <p className="text-gray-600 italic">
                &quot;FreshCart has transformed my shopping experience. The
                quality of the products is outstanding, and the delivery is
                always on time. Highly recommend!&quot;
              </p>
            </blockquote>
          </div>
        </div>

        {/* Right: register card */}
        <div className="rounded-2xl bg-white px-6 py-10 shadow-lg">
          <h2 className="mb-2 text-center text-3xl font-semibold">
            Create Your Account
          </h2>
          <p className="text-center">Start your fresh journey with us today</p>

          <div className="my-10 flex gap-2">
            {socialProviders.map(({ icon, label, color }) => (
              <button
                key={label}
                type="button"
                aria-label={`Sign up with ${label}`}
                className="btn flex grow items-center justify-center border border-gray-300 bg-transparent hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FontAwesomeIcon icon={icon} className={`me-2 ${color}`} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div
            className="relative my-4 flex h-0.5 w-full items-center bg-gray-300/30 before:absolute before:top-1/2 before:left-1/2 before:-translate-1/2 before:bg-white before:px-4 before:content-['or']"
            aria-hidden="true"
          />

          <RegisterForm />

          <p className="my-4 border-t border-gray-300/30 pt-10 text-center">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}