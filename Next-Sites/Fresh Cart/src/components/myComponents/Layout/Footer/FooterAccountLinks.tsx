"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { FooterLink } from "./data/footerData"

export default function FooterAccountLinks({ links }: { links: FooterLink[] }) {
  const { status } = useSession()
  const isLoading = status === "loading"
  const isAuthenticated = status === "authenticated"

  return links
    .filter(
      (link) =>
        !link.access ||
        (!isLoading && (link.access === "user") === isAuthenticated)
    )
    .map((link) => (
      <li key={link.href}>
        <Link
          href={link.href}
          className="text-sm text-gray-400 transition-colors hover:text-primary-400"
        >
          {link.name}
        </Link>
      </li>
    ))
}
