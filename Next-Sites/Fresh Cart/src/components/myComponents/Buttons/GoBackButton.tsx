"use client"

import { useRouter } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons"

export default function GoBackButton() {
  const router = useRouter()

  function handleBack() {
    // if the page was opened directly there is nothing to go back to
    if (window.history.length > 1) router.back()
    else router.push("/")
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-8 py-4 text-lg font-bold text-gray-700 shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-gray-50 hover:shadow-lg sm:w-auto"
    >
      <FontAwesomeIcon
        icon={faArrowLeft}
        className="transition-transform duration-300 group-hover:-translate-x-1"
      />
      Go Back
    </button>
  )
}