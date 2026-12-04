"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBoxOpen,
  faGear,
  faRightFromBracket,
} from "@fortawesome/free-solid-svg-icons"
import {
  faAddressBook,
  faCircleUser,
  faHeart,
  faUser,
} from "@fortawesome/free-regular-svg-icons"

const accountLinks = [
  { name: "My Profile", href: "/profile", icon: faUser },
  { name: "My Orders", href: "/orders", icon: faBoxOpen },
  { name: "My Wishlist", href: "/wishlist", icon: faHeart },
  { name: "Addresses", href: "/profile/addresses", icon: faAddressBook },
  { name: "Settings", href: "/profile/settings", icon: faGear },
]

type Props = {
  name?: string | null
  email?: string | null
  onSignOut: () => void
}

export default function NavbarAccountDropdown({ name, email, onSignOut }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        title="Account"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        className="group relative rounded-full p-2.5 transition-colors hover:bg-gray-100"
      >
        <FontAwesomeIcon
          icon={faCircleUser}
          className="text-xl text-gray-500 transition-colors group-hover:text-primary-600"
        />
      </button>

      <div
        role="menu"
        className={`absolute top-full right-0 mt-2 w-64 origin-top-right rounded-2xl border border-gray-100 bg-white shadow-xl transition-all duration-200 ${
          open
            ? "visible scale-100 opacity-100"
            : "invisible scale-95 opacity-0"
        }`}
      >
        <div className="border-b border-gray-100 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100">
              <FontAwesomeIcon
                icon={faCircleUser}
                className="text-xl text-primary-600"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {name}
              </p>
              <p className="truncate text-xs text-gray-400">{email}</p>
            </div>
          </div>
        </div>

        <div className="py-2">
          {accountLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 transition-colors hover:bg-primary-50 hover:text-primary-600"
            >
              <FontAwesomeIcon
                icon={link.icon}
                className="w-4 text-gray-400"
              />
              {link.name}
            </Link>
          ))}
        </div>

        <div className="border-t border-gray-100 py-2">
          <button
            role="menuitem"
            onClick={() => {
              setOpen(false)
              onSignOut()
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-500 transition-colors hover:bg-red-50"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="w-4" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}
