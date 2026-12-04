export const FREE_SHIPPING_AT = 500
export const SHIPPING_FEE = 50
export const shippingFor = (subtotal: number) =>
  subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE
export const fmt = (n: number) => n.toLocaleString("en-US") // format number  Ex: 1200 => "1,200"
