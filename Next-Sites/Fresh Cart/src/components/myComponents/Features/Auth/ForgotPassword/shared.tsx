import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCheck,
  faEnvelope,
  faKey,
  faLock,
} from "@fortawesome/free-solid-svg-icons"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"

export const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border-2 py-3 pr-4 pl-12 transition-all focus:outline-none ${
    hasError
      ? "border-red-300"
      : "border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
  }`

export const primaryButton =
  "flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"

export function ErrorMessage({ message }: { message?: string | null }) {
  return message ? (
    <p role="alert" className="mt-2 text-sm text-red-500">
      *{message}
    </p>
  ) : null
}

type Prop = {
  current: 1 | 2 | 3
}
// Progress Bar
export function Stepper({ current }: Prop) {
  const steps: IconDefinition[] = [faEnvelope, faKey, faLock]
  return (
    <ol aria-label="Progress" className="mb-8 flex items-center justify-center">
      {steps.map((icon, index) => {
        const number = index + 1
        const complete = number < current
        const active = number === current

        return (
          <li
            key={number}
            className="flex items-center"
            aria-current={active ? "step" : undefined}
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 ${
                complete || active
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-400"
              } ${active ? "ring-4 ring-primary-100" : ""}`}
            >
              <FontAwesomeIcon
                icon={complete ? faCheck : icon}
                className={complete ? "" : "text-xs"}
              />
            </div>
            {number < 3 && (
              <div
                className={`mx-2 h-0.5 w-16 transition-all duration-300 ${complete ? "bg-primary-600" : "bg-gray-200"}`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}
