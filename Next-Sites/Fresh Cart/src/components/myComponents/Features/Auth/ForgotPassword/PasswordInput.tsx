import { faEye, faEyeSlash, faLock } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { InputHTMLAttributes, useState } from "react"
import { ErrorMessage, inputClass } from "./shared"

type Prop = {
  id: string
  label: string
  placeholder: string
  error?: string
} & InputHTMLAttributes<HTMLInputElement>

export default function PasswordInput({
  id,
  label,
  placeholder,
  error,
  ...rest
}: Prop) {
  const [shown, setShown] = useState(false)

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={`${inputClass(!!error)} pr-12`}
          {...rest}
        />
        <FontAwesomeIcon
          icon={faLock}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
        />
        <button
          type="button"
          onClick={() => setShown((current) => !current)}
          aria-label={shown ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <FontAwesomeIcon icon={shown ? faEyeSlash : faEye} />
        </button>
      </div>
      <ErrorMessage message={error} />
    </div>
  )
}
