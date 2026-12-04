"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faChevronRight,
  faGear,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons"

const items = [
  { href: "/profile/addresses", label: "My Addresses", icon: faLocationDot },
  { href: "/profile/settings", label: "Settings", icon: faGear },
]

export default function ProfileNav() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="My account"
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
    >
      <div className="border-b border-gray-100 p-4">
        <h2 className="font-bold text-gray-900">My Account</h2>
      </div>
      <ul className="p-2">
        {items.map((item) => {
          const active = pathname.startsWith(item.href)
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                  active
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${active ? "bg-primary-500 text-white" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"}`}
                >
                  <FontAwesomeIcon icon={item.icon} className="text-sm" />
                </div>
                <span className="flex-1 font-medium">{item.label}</span>
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className={`text-xs ${active ? "text-primary-500" : "text-gray-400"}`}
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
