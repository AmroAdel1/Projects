"use client"

import { useState } from "react"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faCity,
  faLocationDot,
  faPen,
  faPhone,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons"
import {
  addAddress,
  removeAddress,
  updateAddress,
} from "@/actions/addresses/addresses.actions"
import type { Address } from "@/types/addresses/addresses.types"
import AddressModal, { type AddressValues } from "./Forms/AddressModalForm"
import DeleteAddressModal from "./DeleteAddressModal"

export default function AddressesManager({ initial }: { initial: Address[] }) {
  const [addresses, setAddresses] = useState(initial)
  const [modal, setModal] = useState<{ address?: Address } | null>(null)
  const [addressToDelete, setAddressToDelete] = useState<Address | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  async function handleSave(values: AddressValues) {
    const result = modal?.address
      ? await updateAddress(modal.address._id, values)
      : await addAddress(values)
    if (result.status === "fail") return result.message
    setAddresses(result.addresses)
    setModal(null)
    return null
  }

  async function confirmDelete() {
    if (!addressToDelete) return
    setIsDeleting(true)

    const result = await removeAddress(addressToDelete._id)
    if (result.status === "success") {
      setAddresses(result.addresses)
      setAddressToDelete(null)
    } else {
      toast.error(result.message)
    }

    setIsDeleting(false)
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">My Addresses</h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your saved delivery addresses
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModal({})}
          className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-primary-600/25 transition-colors hover:bg-primary-700"
        >
          <FontAwesomeIcon icon={faPlus} className="text-sm" />
          Add Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
          <FontAwesomeIcon
            icon={faLocationDot}
            className="mb-3 text-4xl text-gray-300"
          />
          <p className="text-gray-500">You haven’t saved any addresses yet.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <li
              key={address._id}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:border-primary-100 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-1 items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="text-lg text-primary-600"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1 font-bold text-gray-900">
                      {address.name}
                    </h3>
                    <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                      {address.details}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faPhone} className="text-xs" />
                        {address.phone}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faCity} className="text-xs" />
                        {address.city}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModal({ address })}
                    title="Edit address"
                    aria-label={`Edit ${address.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-primary-100 hover:text-primary-600"
                  >
                    <FontAwesomeIcon icon={faPen} className="text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddressToDelete(address)}
                    title="Delete address"
                    aria-label={`Delete ${address.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-red-100 hover:text-red-600 disabled:opacity-50"
                  >
                    <FontAwesomeIcon icon={faTrash} className="text-sm" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal && (
        <AddressModal
          initial={modal.address}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
      {addressToDelete && (
        <DeleteAddressModal
          address={addressToDelete}
          isDeleting={isDeleting}
          onClose={() => setAddressToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  )
}
