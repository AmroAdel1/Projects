"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faFloppyDisk,
  faSpinner,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import { updateLoggedUserData } from "@/actions/auth/auth.actions"
import { Err, input } from "../Helpers/FormField"

const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian phone number"),
})

type ProfileValues = z.infer<typeof profileSchema>

const fields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your name",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email",
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "01xxxxxxxxx",
    autoComplete: "tel",
  },
] as const

export default function ProfileInformationForm({ name }: { name?: string }) {
  const { data: session, update } = useSession() // gets current session and function to update it
  const [serverError, setServerError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: name ?? "", email: "", phone: "" },
  })

  // waits until email available, then fills form’s email field if it’s currently empty.
  const sessionEmail = session?.user?.email
  useEffect(() => {
    if (sessionEmail && !getValues("email")) {
      setValue("email", sessionEmail)
    }
  }, [sessionEmail, getValues, setValue])

  async function saveProfile(values: ProfileValues) {
    setServerError(null)
    const result = await updateLoggedUserData(values)
    console.log("Update profile response:", result)

    if (result.message === "success" && "user" in result) {
      toast.success("Profile updated")
      await update({ name: result.user.name, email: result.user.email })
      return
    }

    setServerError(
      result.message === "fail"
        ? "The server rejected your profile update. Please check the response in the console."
        : (result.message ?? "We couldn't update your profile")
    )
  }

  return (
    <div className="border-b border-gray-100 p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100">
          <FontAwesomeIcon
            icon={faUser}
            className="text-2xl text-primary-600"
          />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Profile Information</h3>
          <p className="text-sm text-gray-500">Update your personal details</p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit(saveProfile)}
        className="space-y-5"
      >
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={`p-${field.name}`}
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>
            <input
              id={`p-${field.name}`}
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              className={input(!!errors[field.name])}
              {...register(field.name)}
            />
            <Err message={errors[field.name]?.message} />
          </div>
        ))}
        {serverError && (
          <p role="alert" className="text-sm text-red-500">
            *{serverError}
          </p>
        )}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700 disabled:opacity-50"
          >
            <FontAwesomeIcon
              icon={isSubmitting ? faSpinner : faFloppyDisk}
              spin={isSubmitting}
            />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}
