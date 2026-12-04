import { IconDefinition } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type FieldProps = {
  id: string
  label: string
  icon: IconDefinition
  error?: string
  top?: boolean
  hint?: string
  children: React.ReactNode
}

export default function Field({
  id,
  label,
  icon,
  error,
  top,
  hint,
  children,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <div
          className={`absolute left-4 flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 ${top ? "top-4" : "top-1/2 -translate-y-1/2"}`}
        >
          <FontAwesomeIcon icon={icon} className="text-sm text-gray-500" />
        </div>
        {children}
        {hint && (
          <span className="absolute top-1/2 right-4 hidden -translate-y-1/2 text-xs text-gray-400 sm:block">
            {hint}
          </span>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          *{error}
        </p>
      )}
    </div>
  )
}
