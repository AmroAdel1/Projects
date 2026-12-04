"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSpinner } from "@fortawesome/free-solid-svg-icons"
import { ErrorMessage, primaryButton } from "../shared"
import PasswordInput from "../PasswordInput"
import { resetPassword } from "@/api/auth/auth.api"

const passwordSchema = z
  .object({
    password: z.string().min(6, "Must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don’t match",
  })
type PasswordValues = z.infer<typeof passwordSchema>
type Prop = {
  email: string
  onDone: () => void
}

export default function PasswordStepForm({ email, onDone }: Prop) {
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  })

  async function onSubmit({ password }: PasswordValues) {
    setError(null)
    const result = await resetPassword({ email, newPassword: password })
    if ("token" in result) onDone()
    else setError(result.message)
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <PasswordInput
        id="password"
        label="New Password"
        placeholder="Enter new password"
        autoComplete="new-password"
        autoFocus
        error={errors.password?.message}
        {...register("password")}
      />
      <PasswordInput
        id="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm new password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />
      <ErrorMessage message={error} />
      <button type="submit" disabled={isSubmitting} className={primaryButton}>
        {isSubmitting && <FontAwesomeIcon icon={faSpinner} spin />}
        Reset Password
      </button>
    </form>
  )
}
