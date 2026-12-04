"use client"

import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import { Err, input } from "./FormField"

type PasswordFieldProps = {
  id: string
  label: string
  placeholder: string
  hint?: string
  error?: string
} & React.InputHTMLAttributes<HTMLInputElement>

export default function PasswordField({
  id,
  label,
  placeholder,
  hint,
  error,
  ...rest
}: PasswordFieldProps) {
  const [shown, setShown] = useState(false)
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          placeholder={placeholder}
          className={`${input(!!error)} pr-12`}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <FontAwesomeIcon icon={shown ? faEyeSlash : faEye} />
        </button>
      </div>
      {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
      <Err message={error} />
    </div>
  )
}
