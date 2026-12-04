import type { Metadata } from "next"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBox,
  faCheck,
  faCircleExclamation,
  faLock,
  faLocationCrosshairs,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons"
import { getMyOrders } from "@/actions/orders/orders.actions"
import {
  InfoArticle,
  InfoLayout,
  InfoLink,
} from "@/components/myComponents/Info/Info"
import { STATUS, itemCount, orderDate, orderStatus } from "@/lib/orders/orders"
import { fmt } from "@/lib/orders/pricing"

export const metadata: Metadata = {
  title: "Track Your Order | FreshCart",
  description: "Check the status of your FreshCart order.",
  alternates: { canonical: "/track-order" },
}

type Props = { searchParams: Promise<{ order?: string | string[] }> }

export default async function TrackOrderPage({ searchParams }: Props) {
  const raw = (await searchParams).order
  const query = (Array.isArray(raw) ? raw[0] : raw)?.replace(/[^\d]/g, "") ?? ""
  const result = query ? await getMyOrders() : null
  const signedOut =
    result?.status === "fail" && result.message === "please login"
  const order =
    result?.status === "success"
      ? result.orders.find((o) => String(o.id) === query)
      : undefined
  const status = order && STATUS[orderStatus(order)]

  const timeline = order && [
    { label: "Order placed", done: true, note: orderDate(order.createdAt) },
    { label: "Processing", done: true, note: "We’re preparing your items" },
    {
      label: "On the way",
      done: order.isPaid || order.isDelivered,
      note: "Your order is with the courier",
    },
    { label: "Delivered", done: order.isDelivered, note: "Enjoy your purchase" },
  ]

  return (
    <InfoLayout
      crumb="Track Order"
      title="Track Your Order"
      subtitle="Enter your order number to see where it is"
      icon={faLocationCrosshairs}
      next={{ href: "/orders", label: "View My Orders" }}
    >
      <InfoArticle
        icon={faMagnifyingGlass}
        eyebrow="Track"
        title="Find Your Order"
        className="lg:col-span-2"
      >
        <form
          action="/track-order"
          method="get"
          role="search"
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
            />
            <label htmlFor="order" className="sr-only">
              Order number
            </label>
            <input
              id="order"
              name="order"
              inputMode="numeric"
              defaultValue={query}
              placeholder="Order number, e.g. 11264"
              className="w-full rounded-xl border border-gray-200 py-3 pr-4 pl-12 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            Track
          </button>
        </form>
      </InfoArticle>

      {signedOut && (
        <InfoArticle
          icon={faLock}
          eyebrow="Sign in"
          title="Sign In to See Your Order"
          className="lg:col-span-2"
        >
          <p>
            Order details are private.{" "}
            <InfoLink
              href={`/login?callbackUrl=${encodeURIComponent(`/track-order?order=${query}`)}`}
            >
              Sign in
            </InfoLink>{" "}
            to track order #{query}.
          </p>
        </InfoArticle>
      )}

      {result?.status === "success" && !order && (
        <InfoArticle
          icon={faCircleExclamation}
          eyebrow="Not found"
          title="We Couldn’t Find That Order"
          className="lg:col-span-2"
        >
          <p>
            Check the number and try again, or see all your orders in{" "}
            <InfoLink href="/orders">My Orders</InfoLink>.
          </p>
        </InfoArticle>
      )}

      {order && status && timeline && (
        <InfoArticle
          icon={faBox}
          eyebrow="Order status"
          title={`Order #${order.id}`}
          className="lg:col-span-2"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-lg px-2.5 py-1 font-semibold ${status.badge} ${status.text}`}
            >
              {status.label}
            </span>
            <span>
              <FontAwesomeIcon icon={faBox} className="mr-1.5 text-gray-400" />
              {itemCount(order)} items
            </span>
            <span>{fmt(order.totalOrderPrice)} EGP</span>
            <span>Delivering to {order.shippingAddress.city}</span>
          </div>

          <ol className="space-y-5 pt-2">
            {timeline.map((step) => (
              <li key={step.label} className="flex items-start gap-4">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    step.done
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-300"
                  }`}
                >
                  <FontAwesomeIcon icon={faCheck} className="text-xs" />
                </div>
                <div>
                  <p
                    className={`font-semibold ${step.done ? "text-gray-900" : "text-gray-400"}`}
                  >
                    {step.label}
                  </p>
                  <p className="text-gray-500">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </InfoArticle>
      )}
    </InfoLayout>
  )
}