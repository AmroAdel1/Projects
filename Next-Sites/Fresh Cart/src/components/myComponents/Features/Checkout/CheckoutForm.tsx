"use client"

import { useContext, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "react-toastify"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBagShopping,
  faBookmark,
  faBox,
  faCheck,
  faCircleInfo,
  faCity,
  faCreditCard,
  faHouse,
  faLocationDot,
  faMoneyBill,
  faPhone,
  faPlus,
  faShieldHalved,
  faSpinner,
  faTruck,
  faWallet,
} from "@fortawesome/free-solid-svg-icons"
import {
  faCcAmex,
  faCcMastercard,
  faCcVisa,
} from "@fortawesome/free-brands-svg-icons"
import {
  createCashOrder,
  createCheckoutSession,
} from "@/actions/orders/orders.actions"
import { CartContext } from "@/context/CartContext"
import { fmt, shippingFor } from "@/lib/orders/pricing"
import type { CartLine } from "@/lib/carts/cart"
import type { Address } from "@/types/addresses/addresses.types"
import Field from "./Field"

const schema = z.object({
  city: z.string().trim().min(2, "Enter your city"),
  details: z.string().trim().min(5, "Enter your street address"),
  phone: z
    .string()
    .trim()
    .regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian phone number"),
})
type Values = z.infer<typeof schema>
type Method = "cash" | "card"
type Props = { cartId: string; lines: CartLine[]; addresses: Address[] }
const cardHeader = "bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4"
const paymentMethods = [
  {
    key: "cash",
    icon: faMoneyBill,
    title: "Cash on Delivery",
    text: "Pay when your order arrives at your doorstep",
  },
  {
    key: "card",
    icon: faCreditCard,
    title: "Pay Online",
    text: "Secure payment with Credit/Debit Card via Stripe",
  },
] as const

export default function CheckoutForm({ cartId, lines, addresses }: Props) {
  const router = useRouter()
  const { replaceCart } = useContext(CartContext)
  const [method, setMethod] = useState<Method>("cash")
  const [selected, setSelected] = useState(addresses[0]?._id ?? "new")
  const [submitting, setSubmitting] = useState(false)

  const first = addresses[0]
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      city: first?.city ?? "",
      details: first?.details ?? "",
      phone: first?.phone ?? "",
    },
  })

  const locked = selected !== "new"
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.count, 0)
  const shipping = shippingFor(subtotal)
  const total = subtotal + shipping
  const itemCount = lines.reduce((sum, l) => sum + l.count, 0)

  function pick(address: Address) {
    setSelected(address._id)
    setValue("city", address.city, { shouldValidate: true })
    setValue("details", address.details, { shouldValidate: true })
    setValue("phone", address.phone, { shouldValidate: true })
  }

  function chooseNew() {
    setSelected("new")
    setValue("city", "")
    setValue("details", "")
    setValue("phone", "")
  }

  async function onSubmit(values: Values) {
    setSubmitting(true)

    if (method === "cash") {
      const result = await createCashOrder(cartId, values)
      if (result.status === "success") {
        replaceCart(0, [])
        toast.success("Order placed successfully!")
        router.push("/orders")
        return
      }
      toast.error(result.message)
    } else {
      const result = await createCheckoutSession(cartId, values)
      if (result.status === "success") {
        window.location.assign(result.url) // stay in "Processing..." while we leave for Stripe
        return
      }
      toast.error(result.message)
    }
    setSubmitting(false)
  }

  const input = (hasError: boolean) =>
    `w-full rounded-xl border-2 px-4 py-3.5 pl-14 transition-all focus:outline-none ${
      hasError
        ? "border-red-300"
        : "border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
    } ${locked ? "bg-gray-50 text-gray-600" : ""}`

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* shipping address */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className={cardHeader}>
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <FontAwesomeIcon icon={faHouse} /> Shipping Address
              </h2>
              <p className="mt-1 text-sm text-primary-100">
                Where should we deliver your order?
              </p>
            </div>

            <div className="space-y-5 p-6">
              {addresses.length > 0 && (
                <div className="border-b border-gray-100 pb-5">
                  <div className="mb-3 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faBookmark}
                      className="text-sm text-primary-500"
                    />
                    <span className="font-semibold text-gray-800">
                      Saved Addresses
                    </span>
                  </div>
                  <p className="mb-3 text-sm font-medium text-gray-600">
                    Select a saved address or enter a new one below
                  </p>
                  <div className="space-y-3">
                    {addresses.map((address) => {
                      const active = selected === address._id
                      return (
                        <button
                          key={address._id}
                          type="button"
                          onClick={() => pick(address)}
                          aria-pressed={active}
                          className={`w-full rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                            active
                              ? "border-primary-500 bg-primary-50"
                              : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${active ? "bg-primary-500 text-white" : "bg-gray-100 text-gray-500"}`}
                            >
                              <FontAwesomeIcon icon={faLocationDot} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-gray-900">
                                {address.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-sm text-gray-600">
                                {address.details}
                              </p>
                              <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  <FontAwesomeIcon
                                    icon={faPhone}
                                    className="text-[10px]"
                                  />
                                  {address.phone}
                                </span>
                                <span className="flex items-center gap-1">
                                  <FontAwesomeIcon
                                    icon={faCity}
                                    className="text-[10px]"
                                  />
                                  {address.city}
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={chooseNew}
                      aria-pressed={selected === "new"}
                      className={`w-full rounded-xl border-2 border-dashed p-4 text-left transition-all duration-200 ${
                        selected === "new"
                          ? "border-primary-500 bg-primary-50"
                          : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${selected === "new" ? "bg-primary-500 text-white" : "bg-gray-100 text-gray-500"}`}
                        >
                          <FontAwesomeIcon icon={faPlus} />
                        </div>
                        <div>
                          <p
                            className={`font-semibold ${selected === "new" ? "text-primary-700" : "text-gray-800"}`}
                          >
                            Use a different address
                          </p>
                          <p className="mt-0.5 text-xs text-gray-500">
                            Enter a new shipping address manually
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
                  <FontAwesomeIcon
                    icon={faCircleInfo}
                    className="text-sm text-blue-600"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    Delivery Information
                  </p>
                  <p className="mt-0.5 text-xs text-blue-600">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>

              <Field
                id="city"
                label="City"
                icon={faCity}
                error={errors.city?.message}
              >
                <input
                  id="city"
                  type="text"
                  readOnly={locked}
                  placeholder="e.g. Cairo, Alexandria, Giza"
                  aria-invalid={!!errors.city}
                  className={input(!!errors.city)}
                  {...register("city")}
                />
              </Field>

              <Field
                id="details"
                label="Street Address"
                icon={faLocationDot}
                top
                error={errors.details?.message}
              >
                <textarea
                  id="details"
                  rows={3}
                  readOnly={locked}
                  placeholder="Street name, building number, floor, apartment..."
                  aria-invalid={!!errors.details}
                  className={`${input(!!errors.details)} resize-none`}
                  {...register("details")}
                />
              </Field>

              <Field
                id="phone"
                label="Phone Number"
                icon={faPhone}
                error={errors.phone?.message}
                hint="Egyptian numbers only"
              >
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  readOnly={locked}
                  placeholder="01xxxxxxxxx"
                  aria-invalid={!!errors.phone}
                  className={input(!!errors.phone)}
                  {...register("phone")}
                />
              </Field>
            </div>
          </section>

          {/* payment method */}
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className={cardHeader}>
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <FontAwesomeIcon icon={faWallet} /> Payment Method
              </h2>
              <p className="mt-1 text-sm text-primary-100">
                Choose how you’d like to pay
              </p>
            </div>

            <div
              className="space-y-4 p-6"
              role="radiogroup"
              aria-label="Payment method"
            >
              {paymentMethods.map((option) => {
                const active = method === option.key
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setMethod(option.key)}
                    className={`group flex w-full items-center gap-4 rounded-xl border-2 p-5 transition-all ${
                      active
                        ? "border-primary-500 bg-linear-to-r from-primary-50 to-emerald-50 shadow-sm"
                        : "border-gray-200 hover:border-primary-200 hover:bg-gray-50"
                    }`}
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl transition-all ${
                        active
                          ? "bg-linear-to-br from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30"
                          : "bg-gray-100 text-gray-400 group-hover:bg-gray-200"
                      }`}
                    >
                      <FontAwesomeIcon icon={option.icon} className="text-xl" />
                    </div>
                    <div className="flex-1 text-left">
                      <h3
                        className={`font-bold ${active ? "text-primary-700" : "text-gray-900"}`}
                      >
                        {option.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-gray-500">
                        {option.text}
                      </p>
                      {option.key === "card" && (
                        <div
                          className="mt-2 flex items-center gap-2 text-2xl text-gray-400"
                          aria-hidden="true"
                        >
                          <FontAwesomeIcon icon={faCcVisa} />
                          <FontAwesomeIcon icon={faCcMastercard} />
                          <FontAwesomeIcon icon={faCcAmex} />
                        </div>
                      )}
                    </div>
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${active ? "bg-primary-600 text-white" : "border-2 border-gray-200"}`}
                    >
                      {active && (
                        <FontAwesomeIcon icon={faCheck} className="text-xs" />
                      )}
                    </div>
                  </button>
                )
              })}

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-green-100 bg-linear-to-r from-green-50 to-emerald-50 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="text-green-600"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-green-800">
                    Secure &amp; Encrypted
                  </p>
                  <p className="mt-0.5 text-xs text-green-600">
                    Your payment info is protected with 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* order summary */}
        <div className="lg:col-span-1">
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24">
            <div className={cardHeader}>
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <FontAwesomeIcon icon={faBagShopping} /> Order Summary
              </h2>
              <p className="mt-1 text-sm text-primary-100">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </p>
            </div>

            <div className="p-5">
              <ul className="mb-5 max-h-56 space-y-3 overflow-y-auto pr-1">
                {lines.map((line) => (
                  <li
                    key={line.productId}
                    className="flex items-center gap-3 rounded-xl bg-gray-50 p-3 transition-colors hover:bg-gray-100"
                  >
                    <div className="relative h-14 w-14 shrink-0 rounded-lg border border-gray-100 bg-white">
                      <Image
                        src={line.imageCover}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {line.title}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {line.count} × {fmt(line.unitPrice)} EGP
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold text-gray-900">
                      {fmt(line.unitPrice * line.count)}
                    </p>
                  </li>
                ))}
              </ul>

              <hr className="my-4 border-gray-100" />
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">{fmt(subtotal)} EGP</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faTruck} className="text-gray-400" />
                    Shipping
                  </span>
                  <span
                    className={
                      shipping === 0
                        ? "font-semibold text-green-600"
                        : "font-medium"
                    }
                  >
                    {shipping === 0 ? "FREE" : `${fmt(shipping)} EGP`}
                  </span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary-600">
                      {fmt(total)}
                    </span>
                    <span className="ml-1 text-sm text-gray-500">EGP</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-primary-700 py-4 font-bold text-white shadow-lg shadow-primary-600/20 transition-all hover:from-primary-700 hover:to-primary-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <FontAwesomeIcon
                  icon={
                    submitting
                      ? faSpinner
                      : method === "cash"
                        ? faBox
                        : faShieldHalved
                  }
                  spin={submitting}
                />
                {submitting
                  ? "Processing..."
                  : method === "cash"
                    ? "Place Order"
                    : "Proceed to Payment"}
              </button>

              <div className="mt-4 flex items-center justify-center gap-4 border-t border-gray-100 py-3 text-xs text-gray-500">
                <span className="flex items-center gap-1.5">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="text-green-500"
                  />
                  Secure
                </span>
                <span className="h-4 w-px bg-gray-200" />
                <span className="flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faTruck} className="text-blue-500" />
                  Fast Delivery
                </span>
                <span className="h-4 w-px bg-gray-200" />
                <span className="flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faBox} className="text-orange-500" />
                  Easy Returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
