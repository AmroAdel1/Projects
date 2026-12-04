"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons"

type Props = {
  query: string
  onQueryChange: (value: string) => void
  onSubmit: (event: React.FormEvent) => void
  mobile?: boolean
}

export default function NavbarSearchForm({
  query,
  onQueryChange,
  onSubmit,
  mobile = false,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className={
        mobile
          ? "border-b border-gray-100 p-4"
          : "hidden max-w-2xl flex-1 lg:flex"
      }
    >
      <div className="relative w-full">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={
            mobile
              ? "Search products..."
              : "Search for products, brands and more..."
          }
          className={
            mobile
              ? "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-12 text-sm focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
              : "w-full rounded-full border border-gray-200 bg-gray-50/50 px-5 py-3 pr-12 text-sm transition-all focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          }
        />
        <button
          type="submit"
          aria-label="Search"
          className={
            mobile
              ? "absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-primary-600 text-white"
              : "absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700"
          }
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm" />
        </button>
      </div>
    </form>
  )
}
