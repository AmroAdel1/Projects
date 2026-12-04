import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons"

type Props = {
  currentPage: number
  totalPages: number
  basePath: string
  query?: string // the active filters, without page
}

// 1 … 4 5 6 … 20
function getPageItems(current: number, total: number): (number | "gap")[] {
  const pages = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b)

  const items: (number | "gap")[] = []
  pages.forEach((p, i) => {
    if (i > 0 && p - pages[i - 1] > 1) items.push("gap")
    items.push(p)
  })
  return items
}

const box =
  "flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition"
const idle =
  "border-gray-200 bg-white text-gray-700 hover:border-primary-600 hover:text-primary-600"
const active = "border-primary-600 bg-primary-600 text-white"
const disabled = "cursor-not-allowed border-gray-200 bg-gray-50 text-gray-300"

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  query,
}: Props) {
  if (totalPages <= 1) return null

  const href = (page: number) => {
    const qs = [query, page > 1 ? `page=${page}` : ""].filter(Boolean).join("&")
    return qs ? `${basePath}?${qs}` : basePath
  }   // page links keep the active filters

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={href(currentPage - 1)}
          aria-label="Previous page"
          className={`${box} ${idle}`}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </Link>
      ) : (
        <span aria-disabled="true" className={`${box} ${disabled}`}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </span>
      )}

      {getPageItems(currentPage, totalPages).map((item, i) =>
        item === "gap" ? (
          <span
            key={`gap-${i}`}
            aria-hidden="true"
            className="px-1 text-gray-400"
          >
            …
          </span>
        ) : (
          <Link
            key={item}
            href={href(item)}
            aria-label={`Page ${item}`}
            aria-current={item === currentPage ? "page" : undefined}
            className={`${box} ${item === currentPage ? active : idle}`}
          >
            {item}
          </Link>
        )
      )}

      {currentPage < totalPages ? (
        <Link
          href={href(currentPage + 1)}
          aria-label="Next page"
          className={`${box} ${idle}`}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </Link>
      ) : (
        <span aria-disabled="true" className={`${box} ${disabled}`}>
          <FontAwesomeIcon icon={faChevronRight} />
        </span>
      )}
    </nav>
  )
}
