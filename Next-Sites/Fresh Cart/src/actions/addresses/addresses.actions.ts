"use server"

import { getAccessToken } from "@/lib/tokens/getAccessToken"
import {
  Address,
  AddressResult,
  AllAddressResponse,
  AllGetSpecificAddressResponse,
  AllGetUserAddressResponse,
} from "@/types/addresses/addresses.types"
import { revalidatePath } from "next/cache"

const ADDRESS_URL = "https://ecommerce.routemisr.com/api/v1/addresses"

type ApiError = { message?: string }
export type AddressInput = {
  name: string
  details: string
  phone: string
  city: string
}

export async function addAddress(values: AddressInput): Promise<AddressResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(ADDRESS_URL, {
      method: "POST",
      body: JSON.stringify({
        name: values.name.trim(),
        details: values.details.trim(),
        phone: values.phone.trim(),
        city: values.city.trim(),
      }),
      headers: { token, "Content-Type": "application/json" },
    })
    const data: AllAddressResponse & ApiError = await response.json()

    if (response.ok && data.status === "success") {
      revalidatePath("/profile/addresses")
      return { status: "success", addresses: data.data }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to save the address",
    }
  } catch {
    return { status: "fail", message: "Failed to save the address" }
  }
}

export async function removeAddress(addressId: string): Promise<AddressResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${ADDRESS_URL}/${addressId}`, {
      method: "DELETE",
      headers: { token },
    })
    const data: AllAddressResponse & ApiError = await response.json()
    if (response.ok && data.status === "success") {
      revalidatePath("/profile/addresses")
      return { status: "success", addresses: data.data }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to delete the address",
    }
  } catch {
    return { status: "fail", message: "Failed to delete the address" }
  }
}

export async function getSpecificAddress(
  addressId: string
): Promise<AddressResult> {
  try {
    const token = await getAccessToken()
    if (!token) return { status: "fail", message: "Please Login" }

    const response = await fetch(`${ADDRESS_URL}/${addressId}`, {
      headers: { token },
    })
    const data: AllGetSpecificAddressResponse & ApiError = await response.json()

    if (response.ok && data.status === "success") {
      return { addresses: data.data ?? [], status: "success" }
    }
    return {
      status: "fail",
      message: data.message ?? "Failed to get specific address",
    }
  } catch {
    return { status: "fail", message: "Failed to get specific address" }
  }
}

export async function getLoggedUserAddresses(): Promise<Address[]> {
  try {
    const token = await getAccessToken()
    if (!token) return []

    const response = await fetch(ADDRESS_URL, {
      headers: { token },
      cache: "no-store",
    })
    const body: AllGetUserAddressResponse = await response.json()
    return body.data ?? []
  } catch {
    return []
  }
}

// the API has no "update address", so this saves the new one first, then removes the old one
export async function updateAddress(
  addressId: string,
  values: AddressInput
): Promise<AddressResult> {
  const added = await addAddress(values)
  if (added.status === "fail") return added
  const removed = await removeAddress(addressId)
  return removed.status === "success" ? removed : added
}
