"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowRight,
  faCircleCheck,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons"

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .pipe(z.email("Enter a valid email address")),
})

export type NewsletterValues = z.infer<typeof newsletterSchema>

export type NewsletterResult = {
  status: "success" | "fail"
  message: string
}

async function subscribeToNewsletter(): Promise<NewsletterResult> {
  return { status: "success", message: "Thanks for subscribing!" }
}

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  })

  // show "You’re In!" for 4s, then clear the field and go back to Subscribe
  useEffect(() => {
    if (!subscribed) return
    const id = setTimeout(() => {
      reset({ email: "" })
      setSubscribed(false)
    }, 4000)
    return () => clearTimeout(id)
  }, [subscribed, reset])

  async function onSubmit() {
    setServerError(null)
    const result = await subscribeToNewsletter()

    if (result.status === "success") setSubscribed(true)
    else setServerError(result.message)
  }

  const errorMessage = errors.email?.message ?? serverError

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="pt-2">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            disabled={isSubmitting || subscribed}
            aria-invalid={!!errorMessage}
            aria-describedby={
              errorMessage ? "newsletter-email-error" : undefined
            }
            className="w-full rounded-2xl border-2 border-gray-200 bg-white px-5 py-4 text-base text-gray-800 shadow-sm transition-all placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none disabled:cursor-not-allowed aria-[invalid=true]:border-red-300"
            {...register("email")}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || subscribed}
          className={`group flex items-center justify-center gap-3 rounded-2xl px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 ${
            subscribed
              ? "bg-emerald-500"
              : "bg-linear-to-r from-emerald-600 to-emerald-500 shadow-emerald-500/30 hover:scale-[1.02] hover:from-emerald-500 hover:to-teal-500 hover:shadow-emerald-500/40 disabled:cursor-not-allowed disabled:opacity-70"
          }`}
        >
          {subscribed ? (
            <>
              <FontAwesomeIcon icon={faCircleCheck} />
              <span>You’re In!</span>
            </>
          ) : isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin />
              <span>Subscribing…</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-sm transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>

      {errorMessage && (
        <p
          id="newsletter-email-error"
          role="alert"
          className="mt-2 pl-1 text-sm text-red-500"
        >
          *{errorMessage}
        </p>
      )}

      <p className="mt-3 pl-1 text-xs text-gray-400">
        ✨ Unsubscribe anytime. No spam, ever.
      </p>

      <p role="status" className="sr-only">
        {subscribed ? "You are subscribed to the newsletter" : ""}
      </p>
    </form>
  )
}
