import Link from "next/link"
import { isValidElement } from "react"
import type { ReactElement, ReactNode } from "react"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export const infoLinkClass =
  "font-semibold text-primary-600 hover:text-primary-700 hover:underline"

const noticeTones = {
  primary: {
    box: "border-primary-200 from-primary-50 to-primary-100/50",
    icon: "bg-primary-500 shadow-primary-500/25",
    title: "text-primary-900",
    text: "text-primary-800",
  },
  amber: {
    box: "border-amber-200 from-amber-50 to-amber-100/50",
    icon: "bg-amber-500 shadow-amber-500/25",
    title: "text-amber-900",
    text: "text-amber-800",
  },
}

type InfoLayoutProps = {
  crumb: string
  title: string
  subtitle: string
  icon: IconDefinition
  notice?: {
    title: string
    text: ReactNode
    icon?: IconDefinition
    tone?: keyof typeof noticeTones
  }
  next?: { href: string; label: string }
  children: ReactNode
}

export function InfoLayout({
  crumb,
  title,
  subtitle,
  icon,
  notice,
  next,
  children,
}: InfoLayoutProps) {
  const tone = noticeTones[notice?.tone ?? "primary"]

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <nav className="mb-8 flex items-center gap-2 text-sm text-white/70">
            <Link
              href="/"
              className="transition-colors duration-200 hover:text-white"
            >
              Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="font-medium text-white">{crumb}</span>
          </nav>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 shadow-2xl ring-1 shadow-primary-900/30 ring-white/30 backdrop-blur-sm">
              <FontAwesomeIcon icon={icon} className="text-4xl" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-2 text-lg text-white/80">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {notice && (
          <div
            className={`mb-12 rounded-3xl border bg-linear-to-r p-6 shadow-sm sm:p-8 ${tone.box}`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-lg ${tone.icon}`}
              >
                <FontAwesomeIcon
                  icon={notice.icon ?? icon}
                  className="text-xl text-white"
                />
              </div>
              <div>
                <h2 className={`mb-2 text-lg font-bold ${tone.title}`}>
                  {notice.title}
                </h2>
                <p className={`leading-relaxed ${tone.text}`}>{notice.text}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {children}
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-6 py-3 font-medium text-gray-700 transition-all duration-200 hover:bg-gray-200"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="text-sm" />
              Back to Home
            </Link>
            {next && (
              <Link
                href={next.href}
                className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 font-medium text-white shadow-lg shadow-primary-500/25 transition-all duration-200 hover:bg-primary-600"
              >
                {next.label}
                <span className="text-lg">→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Icon tile. Must sit inside an element with the `group` class. */
export function InfoIconBox({ icon }: { icon: IconDefinition }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-100 to-primary-50 transition-all duration-300 group-hover:from-primary-500 group-hover:to-primary-400">
      <FontAwesomeIcon
        icon={icon}
        className="text-xl text-primary-600 transition-colors duration-300 group-hover:text-white"
      />
    </div>
  )
}

export function InfoLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Link href={href} className={infoLinkClass}>
      {children}
    </Link>
  )
}

export type InfoItem = string | ReactElement | { label: string; text: ReactNode }

function renderItem(item: InfoItem) {
  if (typeof item === "string" || isValidElement(item)) return item
  return (
    <>
      <strong className="text-gray-800">{item.label}: </strong>
      {item.text}
    </>
  )
}

type InfoArticleProps = {
  icon: IconDefinition
  title: string
  /** Shows "Article N" and numbers items as N.1, N.2, ... */
  number?: number
  /** Overrides the "Article N" label */
  eyebrow?: string
  items?: InfoItem[]
  className?: string
  children?: ReactNode
}

export function InfoArticle({
  icon,
  title,
  number,
  eyebrow,
  items,
  className = "",
  children,
}: InfoArticleProps) {
  const label = eyebrow ?? (number ? `Article ${number}` : undefined)

  return (
    <section
      className={`group rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary-100 hover:shadow-lg sm:p-8 ${className}`}
    >
      <div className="mb-5 flex items-start gap-4">
        <InfoIconBox icon={icon} />
        <div>
          {label && (
            <span className="text-xs font-bold tracking-wider text-primary-600 uppercase">
              {label}
            </span>
          )}
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        </div>
      </div>

      {items && (
        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 leading-relaxed text-gray-600"
            >
              <span className="mt-0.5 shrink-0 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-500">
                {number ? `${number}.${i + 1}` : "•"}
              </span>
              <p className="text-sm">{renderItem(item)}</p>
            </div>
          ))}
        </div>
      )}

      {children && (
        <div className="space-y-3 text-sm leading-relaxed text-gray-600">
          {children}
        </div>
      )}
    </section>
  )
}