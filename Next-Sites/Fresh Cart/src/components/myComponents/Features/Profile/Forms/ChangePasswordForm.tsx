"use client"

import { useState } from "react"
import { signOut } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faLock, faSpinner } from "@fortawesome/free-solid-svg-icons"
import { updateLoggedUserPassword } from "@/actions/auth/auth.actions"
import PasswordField from "../Helpers/PasswordField"

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    password: z.string().min(6, "Must be at least 6 characters"),
    rePassword: z.string(),
  })
  .refine((values) => values.password === values.rePassword, {
    path: ["rePassword"],
    message: "Passwords don’t match",
  })

type PasswordValues = z.infer<typeof passwordSchema>

export default function ChangePasswordForm() {
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
  })

  async function changePassword(values: PasswordValues) {
    setError(null)
    const result = await updateLoggedUserPassword(values)

    if (result.message === "success" && "token" in result) {
      toast.success("Password changed. Please sign in again.")
      await signOut({ callbackUrl: "/login" })
      return
    }

    setError(result.message ?? "We couldn’t change your password")
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100">
          <FontAwesomeIcon icon={faLock} className="text-2xl text-amber-600" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Change Password</h3>
          <p className="text-sm text-gray-500">Update your account password</p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(changePassword)}
        className="space-y-5"
      >
        <PasswordField
          id="currentPassword"
          label="Current Password"
          placeholder="Enter your current password"
          autoComplete="current-password"
          error={errors.currentPassword?.message}
          {...register("currentPassword")}
        />
        <PasswordField
          id="newPassword"
          label="New Password"
          placeholder="Enter your new password"
          hint="Must be at least 6 characters"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <PasswordField
          id="rePassword"
          label="Confirm New Password"
          placeholder="Confirm your new password"
          autoComplete="new-password"
          error={errors.rePassword?.message}
          {...register("rePassword")}
        />
        {error && (
          <p role="alert" className="text-sm text-red-500">
            *{error}
          </p>
        )}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-amber-700 disabled:opacity-50"
          >
            <FontAwesomeIcon
              icon={isSubmitting ? faSpinner : faLock}
              spin={isSubmitting}
            />
            Change Password
          </button>
        </div>
      </form>
    </section>
  )
}
