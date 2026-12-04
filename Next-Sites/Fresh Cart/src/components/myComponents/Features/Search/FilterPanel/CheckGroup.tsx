import type { Option } from "./FiltersPanel"

type CheckGroupProps = {
  title: string
  options: Option[]
  selected: string[]
  onToggle: (id: string) => void
  counts?: Record<string, number> // optional: id -> result count
}

export default function CheckGroup({
  title,
  options,
  selected,
  onToggle,
  counts,
}: CheckGroupProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-gray-900">{title}</h3>
        {selected.length > 0 && (
          <span className="text-xs font-medium text-primary-600">
            {selected.length} selected
          </span>
        )}
      </div>
      <div className="max-h-52 space-y-2 overflow-y-auto">
        {options.map((option) => {
          const isSelected = selected.includes(option.id)
          // a missing key means zero matches, but only when counts exist
          const count = counts ? (counts[option.id] ?? 0) : undefined
          // never disable a checked option, so the user can always uncheck it
          const isEmpty = count === 0 && !isSelected

          return (
            <label
              key={option.id}
              className={`group flex items-center gap-3 ${
                isEmpty ? "cursor-not-allowed opacity-50" : "cursor-pointer"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                disabled={isEmpty}
                onChange={() => onToggle(option.id)}
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="flex-1 text-sm text-gray-600 transition-colors group-hover:text-gray-900">
                {option.name}
              </span>
              {count !== undefined && (
                <span className="text-xs text-gray-400">{count}</span>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}
