import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSpinner } from "@fortawesome/free-solid-svg-icons"

const TONES = {
  primary: "text-primary-600",
  violet: "text-violet-600",
} as const

type Props = { label?: string; tone?: keyof typeof TONES }

export default function LoadingSpinner({
  label = "Loading...",
  tone = "primary",
}: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center py-20"
    >
      <div className="text-center">
        <FontAwesomeIcon
          icon={faSpinner}
          className={`mb-4 animate-spin text-4xl ${TONES[tone]}`}
        />
        <p className="text-gray-500">{label}</p>
      </div>
    </div>
  )
}
