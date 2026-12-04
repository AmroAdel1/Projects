import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight, faBoxOpen } from "@fortawesome/free-solid-svg-icons"

const popular = [
  { name: "Electronics", href: "/categories/6439d2d167d9aa4ca970649f" },
  { name: "Men's Fashion", href: "/categories/6439d5b90049ad0b52b90048" },
  { name: "Women's Fashion", href: "/categories/6439d58a0049ad0b52b9003f" },
  { name: "Home", href: "/categories/6439d3e067d9aa4ca97064c3" },
  { name: "Beauty", href: "/categories/6439d30b67d9aa4ca97064b1" },
]

export default function CartEmpty({ signedIn }: { signedIn: boolean }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 mt-13">
      <div className="max-w-md text-center">
        <div className="relative mb-8">
          <div
            className={`mx-auto flex h-32 w-32 items-center justify-center rounded-full ${
              signedIn
                ? "bg-linear-to-br from-gray-100 to-gray-50"
                : "bg-gray-100"
            }`}
          >
            <FontAwesomeIcon
              icon={faBoxOpen}
              className="text-5xl text-gray-300"
            />
          </div>
          {signedIn && (
            <div className="absolute -bottom-2 left-1/2 h-4 w-24 -translate-x-1/2 rounded-full bg-gray-100 blur-md" />
          )}
        </div>

        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          Your cart is empty
        </h2>
        <p className="mb-8 leading-relaxed text-gray-500">
          Looks like you haven’t added anything to your cart yet.
          <br />
          Start exploring our products!
        </p>

        <Link
          href="/products"
          className={`inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-semibold text-white shadow-lg transition-all active:scale-[0.98] ${
            signedIn
              ? "bg-linear-to-r from-primary-600 to-primary-700 shadow-primary-600/20 hover:from-primary-700 hover:to-primary-800"
              : "bg-primary-600 hover:bg-primary-700"
          }`}
        >
          Start Shopping
          <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
        </Link>

        {signedIn && (
          <div className="mt-12 border-t border-gray-100 py-8">
            <p className="mb-4 text-sm text-gray-400">Popular Categories</p>
            <div className="flex flex-wrap justify-center gap-2">
              {popular.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="rounded-full bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
