"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowLeft,
  faShieldHalved,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons"
import { forgotPassword, verifyResetCode } from "@/api/auth/auth.api"
import { ErrorMessage, inputClass, primaryButton } from "../shared"

const schema = z.object({
  resetCode: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
})
type CodeValues = z.infer<typeof schema>

type Props = {
  email: string
  onVerified: () => void
  onChangeEmail: () => void
}

export default function CodeStepForm({
  email,
  onVerified,
  onChangeEmail,
}: Props) {
  const [error, setError] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(30)
  const [resending, setResending] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CodeValues>({
    resolver: zodResolver(schema),
    defaultValues: { resetCode: "" },
  })

  // Resend Button Cooldown
  useEffect(() => {
    if (cooldown <= 0) return
    const id = setTimeout(() => setCooldown((current) => current - 1), 1000)
    return () => clearTimeout(id)
  }, [cooldown])

  async function onSubmit({ resetCode }: CodeValues) {
    setError(null)
    const result = await verifyResetCode({ resetCode })
    if (result.status?.toLowerCase() === "success") {
      toast.success("Code verified!")
      return onVerified()
    }
    setError(result.message ?? "That code is invalid or has expired")
  }

  async function resend() {
    setResending(true)
    const result = await forgotPassword({ email })
    setResending(false)

    if (result.statusMsg === "success") {
      toast.success("A new code has been sent")
      setCooldown(30)
    } else {
      setError(result.message)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label
          htmlFor="resetCode"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Verification Code
        </label>
        <div className="relative">
          <input
            id="resetCode"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            autoFocus
            placeholder="••••••"
            aria-invalid={!!errors.resetCode}
            className={`${inputClass(!!errors.resetCode)} text-center font-mono text-2xl tracking-[0.5em]`}
            {...register("resetCode", {
              setValueAs: (value: string) => value.replace(/\D/g, ""),
            })}
          />
          <FontAwesomeIcon
            icon={faShieldHalved}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
          />
        </div>
        <ErrorMessage message={errors.resetCode?.message ?? error} />
      </div>

      <p className="text-center text-sm text-gray-500">
        Didn’t receive the code?{" "}
        <button
          type="button"
          onClick={resend}
          disabled={cooldown > 0 || resending}
          className="font-semibold text-primary-600 transition-colors hover:text-primary-700 disabled:text-gray-400"
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend Code"}
        </button>
      </p>

      <button type="submit" disabled={isSubmitting} className={primaryButton}>
        {isSubmitting && <FontAwesomeIcon icon={faSpinner} spin />}
        Verify Code
      </button>

      <div className="text-center">
        <button
          type="button"
          onClick={onChangeEmail}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-primary-600"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
          Change email address
        </button>
      </div>
    </form>
  )
}
