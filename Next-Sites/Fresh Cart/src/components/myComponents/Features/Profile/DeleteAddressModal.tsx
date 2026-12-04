"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSpinner, faTrash } from "@fortawesome/free-solid-svg-icons"
import type { Address } from "@/types/addresses/addresses.types"

type Props = {
  address: Address
  isDeleting: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function DeleteAddressModal({
  address,
  isDeleting,
  onClose,
  onConfirm,
}: Props) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-address-title"
      aria-describedby="delete-address-message"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        disabled={isDeleting}
        className="absolute inset-0 bg-black/50 disabled:cursor-wait"
      />
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <h2
          id="delete-address-title"
          className="text-lg font-bold text-gray-900"
        >
          Delete address?
        </h2>
        <p id="delete-address-message" className="mt-2 text-sm text-gray-600">
          Delete “{address.name}”? This action can’t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-wait disabled:opacity-60"
          >
            <FontAwesomeIcon
              icon={isDeleting ? faSpinner : faTrash}
              spin={isDeleting}
            />
            {isDeleting ? "Deleting..." : "Delete address"}
          </button>
        </div>
      </div>
    </div>
  )
}
