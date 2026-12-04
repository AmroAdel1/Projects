import { ResetPasswordBody } from "@/actions/auth/auth.actions"
import type {
  AllAuthResponse,
  AllForgotPasswordResponse,
  AllGetAllUsersResponse,
  AllResetPasswordResponse,
  AllVerifyResetCodeResponse,
  AuthErrorResponse,
} from "@/types/auth/auth.types"

const API = "https://ecommerce.routemisr.com/api/v1"
const NETWORK_ERROR =
  "Network error. Please check your connection and try again."

export interface ForgotPasswordBody {
  email: string
}

export interface VerifyResetCodeBody {
  resetCode: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  rePassword: string
  phone: string
}

function post(path: string, body: unknown) {
  return fetch(`${API}/auth/${path}`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": "application/json" },
  })
}

export async function registerUser(
  values: RegisterPayload
): Promise<AllAuthResponse | AuthErrorResponse> {
  try {
    const response = await post("signup", values)
    return await response.json()
  } catch {
    return { message: NETWORK_ERROR }
  }
}

export async function forgotPassword(
  body: ForgotPasswordBody
): Promise<AllForgotPasswordResponse> {
  try {
    const response = await post("forgotPasswords", body)
    return await response.json()
  } catch {
    return { statusMsg: "fail", message: NETWORK_ERROR }
  }
}

export async function resetPassword(
  values: ResetPasswordBody
): Promise<AllResetPasswordResponse | AuthErrorResponse> {
  try {
    const response = await fetch(`${API}/auth/resetPassword`, {
      method: "PUT",
      body: JSON.stringify(values),
      headers: { "content-type": "application/json" },
    })
    return await response.json()
  } catch {
    return {
      message: NETWORK_ERROR,
    }
  }
}

export async function verifyResetCode(
  body: VerifyResetCodeBody
): Promise<AllVerifyResetCodeResponse> {
  try {
    const response = await post("verifyResetCode", body)
    return await response.json()
  } catch {
    return { message: NETWORK_ERROR }
  }
}

export async function getAllUsers(): Promise<
  AllGetAllUsersResponse | AuthErrorResponse
> {
  try {
    const response = await fetch(`${API}/users?limit=10`)
    return await response.json()
  } catch {
    return { message: NETWORK_ERROR }
  }
}
