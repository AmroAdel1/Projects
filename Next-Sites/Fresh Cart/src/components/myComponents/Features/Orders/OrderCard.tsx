import Image from "next/image"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBox,
  faCalendarDays,
  faCreditCard,
  faHashtag,
  faLocationDot,
  faMoneyBill,
  faPhone,
  faReceipt,
} from "@fortawesome/free-solid-svg-icons"
import { STATUS, itemCount, orderDate, orderStatus } from "@/lib/orders/orders"
import { fmt } from "@/lib/orders/pricing"
import { Order } from "@/types/orders/orders.types"
import OrderDetailsButton from "./OrderDetailsButton"
import OrderDetailsPanel from "./OrderDetailsPanel"
import OrderCardFrame from "./OrderCardFrame"
import { OrderDetailsProvider } from "@/context/OrderDetailsProvider"

export default function OrderCard({ order }: { order: Order }) {
  const statusKey = orderStatus(order)
  const status = STATUS[statusKey]
  const isCard = order.paymentMethodType === "card"
  const first = order.cartItems[0]?.product
  const extra = order.cartItems.length - 1
  const count = itemCount(order)
  const subtotal = order.totalOrderPrice - order.shippingPrice - order.taxPrice

  return (
    <OrderDetailsProvider>
      <OrderCardFrame>
        <div className="p-5 sm:p-6">
          <div className="flex gap-5">
            <div className="relative shrink-0">
              <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-gray-100 bg-linear-to-br from-gray-50 to-white sm:h-28 sm:w-28">
                {first?.imageCover && (
                  <Image
                    src={first.imageCover}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-contain p-2.5"
                  />
                )}
              </div>
              {extra > 0 && (
                <div className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white shadow-lg">
                  +{extra}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <div
                    className={`mb-2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 ${status.badge}`}
                  >
                    <FontAwesomeIcon
                      icon={status.icon}
                      className={`text-xs ${status.text}`}
                    />
                    <span className={`text-xs font-semibold ${status.text}`}>
                      {status.label}
                    </span>
                  </div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                    <FontAwesomeIcon
                      icon={faHashtag}
                      className="text-xs text-gray-400"
                    />
                    {order.id}
                  </h3>
                </div>
                <div
                  title={isCard ? "Paid online" : "Cash on delivery"}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${isCard ? "bg-purple-100" : "bg-green-100"}`}
                >
                  <FontAwesomeIcon
                    icon={isCard ? faCreditCard : faMoneyBill}
                    className={isCard ? "text-purple-600" : "text-green-600"}
                  />
                </div>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <FontAwesomeIcon
                    icon={faCalendarDays}
                    className="text-xs text-gray-400"
                  />
                  {orderDate(order.createdAt)}
                </span>
                <span className="h-1 w-1 rounded-full bg-gray-300" />
                <span className="flex items-center gap-1.5">
                  <FontAwesomeIcon
                    icon={faBox}
                    className="text-xs text-gray-400"
                  />
                  {count} {count === 1 ? "item" : "items"}
                </span>
                <span className="h-1 w-1 rounded-full bg-gray-300" />
                <span className="flex items-center gap-1.5">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    className="text-xs text-gray-400"
                  />
                  {order.shippingAddress.city}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-2xl font-bold text-gray-900">
                    {fmt(order.totalOrderPrice)}
                  </span>
                  <span className="ml-1 text-sm font-medium text-gray-400">
                    EGP
                  </span>
                </div>
                <OrderDetailsButton orderId={order.id} />
              </div>
            </div>
          </div>
        </div>

        <OrderDetailsPanel orderId={order.id}>
          <div>
            <div className="border-t border-gray-100 bg-gray-50/50">
              <div className="p-5 sm:p-6">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary-100">
                    <FontAwesomeIcon
                      icon={faReceipt}
                      className="text-xs text-primary-600"
                    />
                  </span>
                  Order Items
                </h4>
                <ul className="space-y-3">
                  {order.cartItems.map((item) => (
                    <li
                      key={item._id}
                      className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4"
                    >
                      <div className="relative h-16 w-16 shrink-0 rounded-xl bg-gray-50 p-2">
                        {item.product?.imageCover && (
                          <Image
                            src={item.product.imageCover}
                            alt={item.product.title}
                            fill
                            sizes="64px"
                            className="object-contain"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-gray-900">
                          {item.product?.title ?? "Product no longer available"}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          <span className="font-medium text-gray-700">
                            {item.count}
                          </span>{" "}
                          × {fmt(item.price)} EGP
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-bold text-gray-900">
                          {fmt(item.count * item.price)}
                        </p>
                        <p className="text-xs text-gray-400">EGP</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2 sm:px-6 sm:pb-6">
              <div className="rounded-xl border border-gray-100 bg-white p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-100">
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="text-xs text-blue-600"
                    />
                  </span>
                  Delivery Address
                </h4>
                <div className="space-y-2">
                  <p className="font-medium text-gray-900">
                    {order.shippingAddress.city}
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {order.shippingAddress.details}
                  </p>
                  <p className="flex items-center gap-2 pt-1 text-sm text-gray-600">
                    <FontAwesomeIcon
                      icon={faPhone}
                      className="text-xs text-gray-400"
                    />
                    {order.shippingAddress.phone}
                  </p>
                </div>
              </div>

              <div className={`rounded-xl border p-4 ${status.summary}`}>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg ${status.summaryIcon}`}
                  >
                    <FontAwesomeIcon
                      icon={status.icon}
                      className="text-xs text-white"
                    />
                  </span>
                  Order Summary
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium">{fmt(subtotal)} EGP</span>
                  </div>
                  {order.taxPrice > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>Tax</span>
                      <span className="font-medium">
                        {fmt(order.taxPrice)} EGP
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium">
                      {order.shippingPrice === 0
                        ? "Free"
                        : `${fmt(order.shippingPrice)} EGP`}
                    </span>
                  </div>
                  <hr className="my-2 border-gray-200/50" />
                  <div className="flex justify-between border-t border-gray-200/50 pt-2">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-gray-900">
                      {fmt(order.totalOrderPrice)} EGP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </OrderDetailsPanel>
      </OrderCardFrame>
    </OrderDetailsProvider>
  )
}
