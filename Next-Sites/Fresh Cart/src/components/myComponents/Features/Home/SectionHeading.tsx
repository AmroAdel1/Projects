type SectionHeadingProps = {
  id: string
  before: string
  highlight: string
  action?: React.ReactNode
}

export default function SectionHeading({
  id,
  before,
  highlight,
  action,
}: SectionHeadingProps) {
  const heading = (
    <div className="my-8 flex items-center gap-3">
      <div className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
      <h2 id={id} className="text-2xl font-bold text-gray-800 md:text-3xl">
        {before} <span className="text-emerald-600">{highlight}</span>
      </h2>
    </div>
  )

  if (!action) return heading

  return (
    <div className="mb-8 flex flex-col justify-between sm:flex-row sm:items-center">
      {heading}
      {action}
    </div>
  )
}
