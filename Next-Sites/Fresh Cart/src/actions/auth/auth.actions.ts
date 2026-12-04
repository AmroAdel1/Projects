"use server"

import { getAccessToken } from "@/lib/tokens/getAccessToken"
import {
  AllUpdateUserDataResponse,
  AllUpdateUserPasswordResponse,
  AllVerifyTokenResponse,
  AuthErrorResponse,
} from "@/types/auth/auth.types"

export interface UpdateProfileBody {
  name: string
  email: string
  phone: string
}
export interface ChangePasswordBody {
  currentPassword: string
  password: string
  rePassword: string
}
export interface ResetPasswordBody {
  email: string
  newPassword: string
}

export async function updateLoggedUserPassword(
  values: ChangePasswordBody
): Promise<AllUpdateUserPasswordResponse | AuthErrorResponse> {
  try {
    const token = await getAccessToken()
    if (!token) return { message: "Please Login" }

    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
      {
        method: "PUT",
        body: JSON.stringify(values),
        headers: {
          token,
          "Content-Type": "application/json",
        },
      }
    )
    return await response.json()
  } catch {
    return {
      message: "Network error. Please check your connection and try again.",
    }
  }
}

export async function updateLoggedUserData(
  values: UpdateProfileBody
): Promise<AllUpdateUserDataResponse | AuthErrorResponse> {
  try {
    const token = await getAccessToken()
    if (!token) return { message: "Please Login" }

    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/updateMe",
      {
        method: "PUT",
        body: JSON.stringify(values),
        headers: { token, "Content-Type": "application/json" },
      }
    )
    return await response.json()
  } catch {
    return {
      message: "Network error. Please check your connection and try again.",
    }
  }
}

export async function verifyToken(): Promise<
  AllVerifyTokenResponse | AuthErrorResponse
> {
  try {
    const token = await getAccessToken()
    if (!token) return { message: "Please Login" }
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/verifyToken",
      {
        headers: { token },
      }
    )
    return await response.json()
  } catch {
    return {
      message: "Network error. Please check your connection and try again.",
    }
  }
}
