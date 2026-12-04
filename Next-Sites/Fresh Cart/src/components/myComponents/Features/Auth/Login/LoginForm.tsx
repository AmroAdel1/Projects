"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons"
import Link from "next/link"

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(z.email("Enter a valid email address")),
  password: z.string().min(1, "Password is required"),
})

type LoginValues = z.infer<typeof loginSchema>

const inputClass =
  "w-full rounded-xl border-2 border-gray-200 px-4 py-3 pl-12 transition-all focus:border-primary-500 focus:ring-2 focus:ring-primary-100 focus:outline-none aria-[invalid=true]:border-red-300"
const iconClass =
  "pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
const errorClass = "mt-1.5 text-sm text-red-600"

// Safety Net: only allow same-site relative paths, to avoid open redirects
function getSafeCallbackUrl() {
  const url = new URLSearchParams(window.location.search).get("callbackUrl")
  return url && url.startsWith("/") && !url.startsWith("//") ? url : "/"
}

export default function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  async function handleLogin(values: LoginValues) {
    setServerError(null)

    const result = await signIn("credentials", {
      ...values,
      redirect: false, // we handle the result ourselves
    })

    if (!result || result.error) {
      setServerError("Invalid email or password")
      toast.error("Invalid email or password")
      return
    }

    toast.success("Login successful")
    router.push(getSafeCallbackUrl())
  }

  return (
    <form
      noValidate
      className="space-y-6"
      onSubmit={handleSubmit(handleLogin)}
      onChange={() => serverError && setServerError(null)}
    >
      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 p-3 text-center text-sm text-red-900"
        >
          {serverError}
        </div>
      )}

      {/* Email */}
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
            placeholder="Enter your email"
            aria-invalid={!!errors.email}
            className={inputClass}
            {...register("email")}
          />
          <FontAwesomeIcon icon={faEnvelope} className={iconClass} />
        </div>
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      {/* Password */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-gray-700"
          >
            Password
          </label>
          <Link
            className="cursor-pointer text-sm font-medium text-primary-600 hover:text-primary-700"
            href="/forget-password"
          >
            Forgot Password?
          </Link>
        </div>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={!!errors.password}
            className={`${inputClass} pr-12`}
            {...register("password")}
          />
          <FontAwesomeIcon icon={faLock} className={iconClass} />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
          </button>
        </div>
        {errors.password && (
          <p className={errorClass}>{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            className="h-4 w-4 rounded border-2 border-gray-300 text-primary-600 accent-primary-600 focus:ring-primary-500"
            type="checkbox"
            name="rememberMe"
          />
          <span className="ml-3 text-sm text-gray-700">Keep me signed in</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <FontAwesomeIcon icon={faSpinner} spin />
            Signing in...
          </>
        ) : (
          "Sign In"
        )}
      </button>
    </form>
  )
}
