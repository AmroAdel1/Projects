export interface AllAddressResponse {
  status: string
  message: string
  data: Address[]
}

export interface Address {
  _id: string
  name: string
  details: string
  phone: string
  city: string
}

/**************** Get Specific Address Response ****************/
export interface AllGetSpecificAddressResponse {
  status: string
  data: Address[]
}

/**************** Get User Address Response ****************/
export interface AllGetUserAddressResponse {
  results: number
  status: string
  data: Address[]
}

export type AddressResult =
  | { status: "success"; addresses: Address[] }
  | { status: "fail"; message: string }
