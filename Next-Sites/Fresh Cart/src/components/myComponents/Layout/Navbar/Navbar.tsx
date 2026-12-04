"use client"

import { useContext, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faTruck,
  faGift,
  faPhone,
  faUserPlus,
  faChevronDown,
  faHeadset,
  faCartShopping,
  faBars,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons"
import {
  faEnvelope,
  faUser,
  faHeart,
} from "@fortawesome/free-regular-svg-icons"
import { WishList } from "@/context/WishListContext"
import { CartContext } from "@/context/CartContext"
import { categories, navLinks } from "./data/navbarData"
import NavbarSearchForm from "./Forms/NavbarSearchForm"
import NavbarAccountDropdown from "./NavbarAccountDropdown"
import NavbarMobileDrawer from "./NavbarMobileDrawer"

export default function Navbar() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [query, setQuery] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const { numOfWishListItems } = useContext(WishList)
  const { numOfCartItems } = useContext(CartContext)

  const isLoading = status === "loading"
  const isAuthenticated = status === "authenticated"
  const user = session?.user

  const handleSignOut = async () => {
    setMenuOpen(false)
    await signOut({ redirect: false })
    toast.success("Signed out successfully")
    router.push("/")
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    setMenuOpen(false)
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <>
      {/* Top bar (desktop only) */}
      <div className="hidden border-b border-gray-100 text-sm lg:block">
        <div className="container mx-auto px-4">
          <div className="flex h-10 items-center justify-between">
            <div className="flex items-center gap-6 text-gray-500">
              <span className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faTruck}
                  className="text-xs text-primary-600"
                />
                Free Shipping on Orders 500 EGP
              </span>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faGift}
                  className="text-xs text-primary-600"
                />
                New Arrivals Daily
              </span>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4 text-gray-500">
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-1.5 transition-colors hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faPhone} className="text-xs" />
                  <span>+1 (800) 123-4567</span>
                </a>
                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-1.5 transition-colors hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
                  <span>support@freshcart.com</span>
                </a>
              </div>

              {!isLoading && (
                <>
                  <span className="h-4 w-px bg-gray-200" />
                  {isAuthenticated ? (
                    <div className="flex items-center gap-4">
                      <Link
                        href="/profile"
                        className="flex items-center gap-1.5 text-gray-600 transition-colors hover:text-primary-600"
                      >
                        <FontAwesomeIcon icon={faUser} className="text-xs" />
                        <span>{user?.name}</span>
                      </Link>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center gap-1.5 text-gray-600 transition-colors hover:text-red-500"
                      >
                        <FontAwesomeIcon
                          icon={faRightFromBracket}
                          className="text-xs"
                        />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <Link
                        href="/login"
                        className="flex items-center gap-1.5 text-gray-600 transition-colors hover:text-primary-600"
                      >
                        <FontAwesomeIcon icon={faUser} className="text-xs" />
                        <span>Sign In</span>
                      </Link>
                      <Link
                        href="/register"
                        className="flex items-center gap-1.5 text-gray-600 transition-colors hover:text-primary-600"
                      >
                        <FontAwesomeIcon
                          icon={faUserPlus}
                          className="text-xs"
                        />
                        <span>Sign Up</span>
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px] lg:gap-8">
            <Link href="/" className="shrink-0">
              <Image
                src="/freshcart-logo.svg"
                alt="FreshCart"
                width={160}
                height={31}
                priority
                className="h-6 w-auto lg:h-8"
              />
            </Link>

            <NavbarSearchForm
              query={query}
              onQueryChange={setQuery}
              onSubmit={handleSearch}
            />

            {/* Desktop nav */}
            <nav className="hidden items-center gap-6 xl:flex">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-medium text-gray-700 transition-colors hover:text-primary-600"
                >
                  {l.name}
                </Link>
              ))}

              <div className="group relative">
                <button className="flex items-center gap-1.5 py-2 font-medium text-gray-700 transition-colors hover:text-primary-600">
                  Categories
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="text-[10px] transition-transform group-hover:rotate-180"
                  />
                </button>
                <div className="invisible absolute top-full left-0 pt-1 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="min-w-[200px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                    {categories.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block px-4 py-2.5 text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/brands"
                className="font-medium text-gray-700 transition-colors hover:text-primary-600"
              >
                Brands
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 lg:gap-2">
              <Link
                href="/contact"
                className="mr-2 hidden items-center gap-2 border-r border-gray-200 pr-3 transition-opacity hover:opacity-80 lg:flex"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                  <FontAwesomeIcon
                    icon={faHeadset}
                    className="text-primary-600"
                  />
                </div>
                <div className="text-xs">
                  <div className="text-gray-400">Support</div>
                  <div className="font-semibold text-gray-700">24/7 Help</div>
                </div>
              </Link>

              <Link
                href="/wishlist"
                title="Wishlist"
                aria-label={`Wishlist, ${numOfWishListItems} ${numOfWishListItems === 1 ? "item" : "items"}`}
                className="group relative rounded-full p-2.5 transition-colors hover:bg-gray-100"
              >
                <FontAwesomeIcon
                  icon={faHeart}
                  className="text-xl text-gray-500 transition-colors group-hover:text-primary-600"
                />
                {numOfWishListItems > 0 && (
                  <span className="absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {numOfWishListItems > 9 ? "9+" : numOfWishListItems}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                title="Cart"
                aria-label={`Cart, ${numOfCartItems} ${numOfCartItems === 1 ? "item" : "items"}`}
                className="group relative rounded-full p-2.5 transition-colors hover:bg-gray-100"
              >
                <FontAwesomeIcon
                  icon={faCartShopping}
                  className="text-xl text-gray-500 transition-colors group-hover:text-primary-600"
                />
                {numOfCartItems > 0 && (
                  <span className="absolute top-0.5 right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {numOfCartItems > 9 ? "9+" : numOfCartItems}
                  </span>
                )}
              </Link>

              {!isLoading && !isAuthenticated && (
                <Link
                  href="/login"
                  className="ml-2 hidden items-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-primary-600/20 transition-colors hover:bg-primary-700 lg:flex"
                >
                  <FontAwesomeIcon icon={faUser} className="text-xs" />
                  Sign In
                </Link>
              )}

              {isAuthenticated && (
                <div className="hidden lg:block">
                  <NavbarAccountDropdown
                    name={user?.name}
                    email={user?.email}
                    onSignOut={handleSignOut}
                  />
                </div>
              )}

              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 lg:hidden"
              >
                <FontAwesomeIcon icon={faBars} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <NavbarMobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
        isLoading={isLoading}
        isAuthenticated={isAuthenticated}
        userName={user?.name}
        wishlistCount={numOfWishListItems}
        cartCount={numOfCartItems}
        onSignOut={handleSignOut}
      />
    </>
  )
}
