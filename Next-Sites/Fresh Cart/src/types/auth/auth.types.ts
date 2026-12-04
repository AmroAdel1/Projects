export interface AllAuthResponse {
  message: string
  user: User
  token: string
}

export interface User {
  name: string
  email: string
  role: string
}

/**************** Forgot Password Response ****************/
export interface AllForgotPasswordResponse {
  statusMsg: string
  message: string
}

/**************** Verify Reset Code Response ****************/
export interface AllVerifyResetCodeResponse {
  status?: string
  message?: string
}

/**************** Update User Password Response ****************/
export interface AllUpdateUserPasswordResponse {
  message: string
  user: User
  token: string
}

/**************** ResetPassword Response ****************/
export interface AllResetPasswordResponse {
  token: string
}

/**************** Update User Data Response ****************/
export interface AllUpdateUserDataResponse {
  message: string
  user: User
}

/**************** Get All Users Response ****************/
export interface AllGetAllUsersResponse {
  totalUsers: number
  metadata: Metadata
  users: User2[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface User2 {
  _id: string
  name: string
  email: string
  createdAt: string
}

/**************** Verify Token Response ****************/
export interface AllVerifyTokenResponse {
  message: string
  decoded: Decoded
}

export interface Decoded {
  id: string
  name: string
  role: string
  iat: number
  exp: number
}

// Failure shape (e.g. 409 "Account Already Exists"). Unverified: confirm in Postman.
export interface AuthErrorResponse {
  statusMsg?: string
  message: string
}

export function isAuthSuccess(
  res: AllAuthResponse | AuthErrorResponse
): res is AllAuthResponse {
  return res.message === "success" && "token" in res
}
