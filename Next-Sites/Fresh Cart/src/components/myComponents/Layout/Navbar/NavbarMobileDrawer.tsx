"use client"

import Image from "next/image"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCartShopping,
  faHeadset,
  faXmark,
} from "@fortawesome/free-solid-svg-icons"
import { faHeart } from "@fortawesome/free-regular-svg-icons"
import { navLinks } from "./data/navbarData"
import NavbarSearchForm from "./Forms/NavbarSearchForm"

type Props = {
  open: boolean
  onClose: () => void
  query: string
  onQueryChange: (value: string) => void
  onSearch: (event: React.FormEvent) => void
  isLoading: boolean
  isAuthenticated: boolean
  userName?: string | null
  wishlistCount: number
  cartCount: number
  onSignOut: () => void
}

export default function NavbarMobileDrawer({
  open,
  onClose,
  query,
  onQueryChange,
  onSearch,
  isLoading,
  isAuthenticated,
  userName,
  wishlistCount,
  cartCount,
  onSignOut,
}: Props) {
  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 lg:hidden ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-4">
          <Image
            src="/freshcart-logo.svg"
            alt="FreshCart"
            width={160}
            height={31}
            className="h-8 w-auto"
          />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
          >
            <FontAwesomeIcon icon={faXmark} className="text-gray-600" />
          </button>
        </div>

        <NavbarSearchForm
          query={query}
          onQueryChange={onQueryChange}
          onSubmit={onSearch}
          mobile
        />

        <nav className="space-y-1 p-4">
          {[
            ...navLinks,
            { name: "Categories", href: "/categories" },
            { name: "Brands", href: "/brands" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="mx-4 border-t border-gray-100" />

        <div className="space-y-1 p-4">
          <Link
            href="/wishlist"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-primary-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50">
              <FontAwesomeIcon icon={faHeart} className="text-red-500" />
            </div>
            <span className="font-medium text-gray-700">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-primary-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50">
              <FontAwesomeIcon
                icon={faCartShopping}
                className="text-primary-600"
              />
            </div>
            <span className="font-medium text-gray-700">Cart</span>
            {cartCount > 0 && (
              <span className="ml-auto rounded-full bg-primary-600 px-2 py-0.5 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {!isLoading &&
          (isAuthenticated ? (
            <div className="grid grid-cols-2 gap-3 px-4 pb-4">
              <Link
                href="/profile"
                onClick={onClose}
                className="flex items-center justify-center truncate rounded-xl bg-primary-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
              >
                {userName ?? "My Account"}
              </Link>
              <button
                onClick={onSignOut}
                className="flex items-center justify-center rounded-xl border-2 border-red-200 px-4 py-3 font-semibold text-red-500 transition-colors hover:bg-red-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 px-4 pb-4">
              <Link
                href="/login"
                onClick={onClose}
                className="flex items-center justify-center rounded-xl bg-primary-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={onClose}
                className="flex items-center justify-center rounded-xl border-2 border-primary-600 px-4 py-3 font-semibold text-primary-600 transition-colors hover:bg-primary-50"
              >
                Sign Up
              </Link>
            </div>
          ))}

        <Link
          href="/contact"
          onClick={onClose}
          className="mx-4 mb-4 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-colors hover:bg-primary-50"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
            <FontAwesomeIcon icon={faHeadset} className="text-primary-600" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-700">
              Need Help?
            </div>
            <div className="text-sm text-primary-600">Contact Support</div>
          </div>
        </Link>
      </aside>
    </div>
  )
}
