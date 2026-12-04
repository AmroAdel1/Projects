"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheck, faPaperPlane } from "@fortawesome/free-solid-svg-icons"

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.email("Enter a valid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long (max 2000 characters)"),
})

type ContactValues = z.infer<typeof contactSchema>

const inputClass =
  "w-full rounded-xl border border-gray-200 px-4 py-3 transition-all focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
const labelClass = "mb-2 block text-sm font-medium text-gray-700"
const errorClass = "mt-1.5 text-sm text-red-600"

export default function ContactForm() {
  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  })

  useEffect(() => {
    if (!sent) return
    const timer = setTimeout(() => setSent(false), 3000)
    return () => clearTimeout(timer) // cleans up if the component unmounts or a new send happens
  }, [sent])

  async function handleSubmitMessage() {
    await new Promise((resolve) => setTimeout(resolve, 800))
    setSent(true)
    reset()
  }

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={handleSubmit(handleSubmitMessage)}
    >
      {sent && (
        <div
          role="status"
          className="mb-6 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
            <FontAwesomeIcon
              className="text-sm text-green-600"
              icon={faCheck}
            />
          </div>
          <div>
            <p className="font-medium text-green-800">
              Message sent successfully!
            </p>
            <p className="text-sm text-green-600">
              We&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="John Doe"
            aria-invalid={!!errors.name}
            className={inputClass}
            {...register("name")}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            aria-invalid={!!errors.email}
            className={inputClass}
            {...register("email")}
          />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          Subject
        </label>
        <select
          id="subject"
          aria-invalid={!!errors.subject}
          className={`${inputClass} bg-white`}
          {...register("subject")}
        >
          <option value="">Select a subject</option>
          <option value="general">General Inquiry</option>
          <option value="order">Order Support</option>
          <option value="shipping">Shipping Question</option>
          <option value="returns">Returns &amp; Refunds</option>
          <option value="product">Product Information</option>
          <option value="feedback">Feedback &amp; Suggestions</option>
          <option value="other">Other</option>
        </select>
        {errors.subject && (
          <p className={errorClass}>{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="How can we help you?"
          aria-invalid={!!errors.message}
          className={`${inputClass} resize-none`}
          {...register("message")}
        />
        {errors.message && (
          <p className={errorClass}>{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-8 py-3.5 font-semibold text-white shadow-sm shadow-primary-600/20 transition-colors hover:cursor-pointer hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
      >
        <FontAwesomeIcon icon={faPaperPlane} />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  )
}
