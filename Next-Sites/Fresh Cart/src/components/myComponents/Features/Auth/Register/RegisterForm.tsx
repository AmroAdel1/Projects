"use client"

import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUserPlus, faSpinner } from "@fortawesome/free-solid-svg-icons"
import { registerUser } from "@/api/auth/auth.api"
import { isAuthSuccess } from "@/types/auth/auth.types"
import Link from "next/link"

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Please enter your name")
      .min(3, "Name must be at least 3 characters")
      .max(30, "Name is too long (max 30 characters)"),
    email: z
      .string()
      .min(1, "Please enter your email")
      .pipe(z.email("Enter a valid email address")),
    password: z
      .string()
      .min(1, "Please enter your password")
      .min(8, "Password must be at least 8 characters")
      .regex(/\d/, "Include at least one number")
      .regex(/[^A-Za-z0-9]/, "Include at least one symbol"),
    rePassword: z.string().min(1, "Please confirm your password"),
    phone: z
      .string()
      .min(1, "Please enter your phone number")
      .regex(
        /^01[0125][0-9]{8}$/,
        "Enter a valid Egyptian number (e.g. 01012345678)"
      ),
    terms: z
      .boolean()
      .refine((v) => v, "You must accept the terms and conditions"),
  })
  .refine((v) => v.password === v.rePassword, {
    path: ["rePassword"],
    message: "Passwords must match",
  })

type RegisterValues = z.infer<typeof registerSchema>
type Prop = {
  id: string
  message?: string
  className?: string
}

function FieldError({ id, message, className = "-mt-0.5" }: Prop) {
  if (!message) return null
  return (
    <p id={id} role="alert" className={`text-sm text-red-500 ${className}`}>
      *{message}
    </p>
  )
}

function getStrength(password: string) {
  let score = 0
  if (password.length >= 8) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++

  if (score <= 1) return { score, label: "Weak", color: "bg-red-500" }
  if (score === 2) return { score, label: "Fair", color: "bg-orange-500" }
  if (score === 3) return { score, label: "Good", color: "bg-yellow-500" }
  return { score, label: "Strong", color: "bg-green-500" }
}

export default function RegisterForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
  })

  const password = useWatch({ control, name: "password", defaultValue: "" })
  const strength = getStrength(password)

  async function handleRegister({ ...values }: RegisterValues) {
    setServerError(null)
    const response = await registerUser(values) // `terms` is not sent to the API

    if (!isAuthSuccess(response)) {
      setServerError(response.message)
      toast.error(response.message)
      return
    }

    toast.success("Account created! Please sign in.")
    router.push("/login")
  }

  return (
    <form
      className="space-y-7"
      noValidate
      onSubmit={handleSubmit(handleRegister)}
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

      {/* Name */}
      <div className="flex flex-col gap-2">
        <label htmlFor="name">Name*</label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          className="form-control"
          placeholder="Ali"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
        <FieldError id="name-error" message={errors.name?.message} />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label htmlFor="email">Email*</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="form-control"
          placeholder="ali@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        <FieldError id="email-error" message={errors.email?.message} />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-2">
        <label htmlFor="password">Password*</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className="form-control"
          placeholder="create a strong password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        <FieldError id="password-error" message={errors.password?.message} />
        <div className="flex items-center gap-2">
          <div
            className="h-1 grow overflow-hidden rounded-md bg-gray-200"
            role="progressbar"
            aria-valuenow={strength.score * 25}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Password strength: ${strength.label}`}
          >
            <div
              className={`h-full transition-all duration-300 ease-out ${strength.color}`}
              style={{ width: `${strength.score * 25}%` }}
            />
          </div>
          <span className="min-w-[50px] text-sm font-medium">
            {strength.label}
          </span>
        </div>
        {!errors.password && (
          <p className="-mt-2 text-xs text-gray-500">
            Must be at least 8 characters with numbers and symbols
          </p>
        )}
      </div>

      {/* Confirm password */}
      <div className="flex flex-col gap-2">
        <label htmlFor="rePassword">Confirm Password*</label>
        <input
          id="rePassword"
          type="password"
          autoComplete="new-password"
          className="form-control"
          placeholder="confirm your password"
          aria-invalid={!!errors.rePassword}
          aria-describedby={errors.rePassword ? "rePassword-error" : undefined}
          {...register("rePassword")}
        />
        <FieldError
          id="rePassword-error"
          message={errors.rePassword?.message}
        />
      </div>

      {/* Phone */}
      <div className="flex flex-col gap-2">
        <label htmlFor="phone">Phone Number*</label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          className="form-control"
          placeholder="01012345678"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          {...register("phone")}
        />
        <FieldError id="phone-error" message={errors.phone?.message} />
      </div>

      {/* Terms */}
      <div>
        <div className="flex items-center gap-2">
          <input
            id="terms"
            type="checkbox"
            className="size-4 accent-primary-600"
            aria-describedby={errors.terms ? "terms-error" : undefined}
            {...register("terms")}
          />
          <label htmlFor="terms" className="ms-2">
            I agree to the{" "}
            <Link className="text-primary-600 hover:underline" href="/terms">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link className="text-primary-600 hover:underline" href="/privacy">
              Privacy Policy
            </Link>{" "}
            *
          </label>
        </div>
        <FieldError
          id="terms-error"
          message={errors.terms?.message}
          className="mt-1"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="btn w-full bg-primary-600 text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <FontAwesomeIcon icon={faSpinner} spin className="me-2" />
            <span>Creating account...</span>
          </>
        ) : (
          <>
            <FontAwesomeIcon icon={faUserPlus} className="me-2" />
            <span>Create My Account</span>
          </>
        )}
      </button>
    </form>
  )
}
