"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSpinner, faXmark } from "@fortawesome/free-solid-svg-icons"
import type { Address } from "@/types/addresses/addresses.types"

const schema = z.object({
  name: z.string().trim().min(2, "Give the address a name, like Home"),
  details: z.string().trim().min(5, "Enter the street address"),
  phone: z
    .string()
    .trim()
    .regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian phone number"),
  city: z.string().trim().min(2, "Enter the city"),
})

export type AddressValues = z.infer<typeof schema>

const fields = [
  { name: "name", label: "Name", placeholder: "Home, Work..." },
  { name: "city", label: "City", placeholder: "Cairo" },
  { name: "phone", label: "Phone", placeholder: "01xxxxxxxxx" },
] as const

const fieldClass = (hasError: boolean) =>
  `w-full rounded-xl border px-4 py-3 outline-none transition-all focus:ring-2 ${
    hasError
      ? "border-red-300 focus:ring-red-100"
      : "border-gray-200 focus:border-primary-500 focus:ring-primary-500/20"
  }`

type FormProps = {
  initial?: Address
  onClose: () => void
  onSave: (values: AddressValues) => Promise<string | null>
}

export default function AddressModalForm({ initial, onClose, onSave }: FormProps) {
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddressValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initial?.name ?? "",
      details: initial?.details ?? "",
      phone: initial?.phone ?? "",
      city: initial?.city ?? "",
    },
  })

  // escape key to close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onClose])

  async function onSubmit(values: AddressValues) {
    setError(await onSave(values))
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? "Edit address" : "Add address"}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            {initial ? "Edit Address" : "Add Address"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <FontAwesomeIcon icon={faXmark} className="text-gray-600" />
          </button>
        </div>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <div key={field.name}>
              <label
                htmlFor={`addr-${field.name}`}
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                {field.label}
              </label>
              <input
                id={`addr-${field.name}`}
                autoFocus={index === 0}
                placeholder={field.placeholder}
                className={fieldClass(!!errors[field.name])}
                {...register(field.name)}
              />
              {errors[field.name] && (
                <p role="alert" className="mt-1 text-sm text-red-500">
                  *{errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}

          <div>
            <label
              htmlFor="addr-details"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Street Address
            </label>
            <textarea
              id="addr-details"
              rows={3}
              placeholder="Street name, building number, floor, apartment..."
              className={`${fieldClass(!!errors.details)} resize-none`}
              {...register("details")}
            />
            {errors.details && (
              <p role="alert" className="mt-1 text-sm text-red-500">
                *{errors.details.message}
              </p>
            )}
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-500">
            *{error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700 disabled:opacity-60"
        >
          {isSubmitting && <FontAwesomeIcon icon={faSpinner} spin />}
          {initial ? "Save Changes" : "Add Address"}
        </button>
      </form>
    </div>
  )
}
