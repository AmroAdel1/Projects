import Link from "next/link"

type Crumb = { label: string; href?: string }

type Props = {
  crumbs: Crumb[]
  title: string
  description: string
  icon: React.ReactNode
  tone?: keyof typeof TONES
}

const TONES = {
  primary: "from-primary-600 via-primary-500 to-primary-400",
  violet: "from-violet-600 via-violet-500 to-purple-400",
} as const

export default function PageHero({
  crumbs,
  title,
  description,
  icon,
  tone = "primary",
}: Props) {
  return (
    <div className={`bg-linear-to-br text-white ${TONES[tone]}`}>
      <div className="container mx-auto px-4 py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
            {crumbs.map((crumb, i) => {
              const last = i === crumbs.length - 1
              return (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-white/40">
                      /
                    </span>
                  )}
                  {last || !crumb.href ? (
                    <span
                      aria-current={last ? "page" : undefined}
                      className={last ? "font-medium text-white" : undefined}
                    >
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/20 shadow-xl ring-1 ring-white/30 backdrop-blur-sm">
            {icon}
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-1 text-white/80">{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
