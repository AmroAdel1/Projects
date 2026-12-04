"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowLeft,
  faEnvelope,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons"
import { forgotPassword } from "@/api/auth/auth.api"
import { ErrorMessage, inputClass, primaryButton } from "../shared"

const schema = z.object({
  email: z.email("Enter a valid email address"),
})
type EmailValues = z.infer<typeof schema>

type Props = {
  initial: string
  onSent: (email: string) => void
}

export default function EmailStepForm({ initial, onSent }: Props) {
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: initial },
  })

  async function onSubmit({ email }: EmailValues) {
    setError(null)
    const result = await forgotPassword({ email })
    if (result.statusMsg === "success") {
      toast.success("Reset code sent to your email!")
      onSent(email)
    } else {
      setError(result.message)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Email Address
        </label>
        <div className="relative">
          <input
            id="email"
            type="email"
            autoComplete="email"
            autoFocus
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className={inputClass(!!errors.email)}
            {...register("email")}
          />
          <FontAwesomeIcon
            icon={faEnvelope}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
          />
        </div>
        <ErrorMessage message={errors.email?.message ?? error} />
      </div>
      <button type="submit" disabled={isSubmitting} className={primaryButton}>
        {isSubmitting && <FontAwesomeIcon icon={faSpinner} spin />}
        Send Reset Code
      </button>
      <div className="text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-primary-600"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
          Back to Sign In
        </Link>
      </div>
    </form>
  )
}
