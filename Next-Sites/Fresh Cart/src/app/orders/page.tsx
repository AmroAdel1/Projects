import type { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBagShopping, faBox } from "@fortawesome/free-solid-svg-icons"
import { getMyOrders } from "@/actions/orders/orders.actions"
import OrderCard from "@/components/myComponents/Features/Orders/OrderCard"
import OrdersEmpty from "@/components/myComponents/Features/Orders/OrdersEmpty"

export const metadata: Metadata = {
  title: "My Orders | FreshCart",
  robots: { index: false, follow: false },
}

export default async function OrdersPage() {
  const result = await getMyOrders()
  if (result.status === "fail" && result.message === "please login")
    redirect("/login?callbackUrl=/orders")

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-gray-500"
        >
          <Link href="/" className="transition hover:text-primary-600">
            Home
          </Link>
          <span aria-hidden="true" className="text-gray-300">
            /
          </span>
          <span aria-current="page" className="font-medium text-gray-900">
            My Orders
          </span>
        </nav>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/25">
              <FontAwesomeIcon icon={faBox} className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                My Orders
              </h1>
              {result.status === "success" && result.orders.length > 0 && (
                <p className="mt-0.5 text-sm text-gray-500">
                  Track and manage your {result.orders.length}{" "}
                  {result.orders.length === 1 ? "order" : "orders"}
                </p>
              )}
            </div>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 self-start rounded-xl px-4 py-2 text-sm font-medium text-primary-600 transition-all hover:bg-primary-50 hover:text-primary-700 sm:self-auto"
          >
            <FontAwesomeIcon icon={faBagShopping} className="text-xs" />
            Continue Shopping
          </Link>
        </div>
      </div>

      {result.status === "fail" ? (
        <div className="py-20 text-center">
          <p className="text-gray-600">{result.message}</p>
          <Link
            href="/orders"
            className="mt-4 inline-block font-medium text-primary-600 hover:text-primary-700"
          >
            Try again
          </Link>
        </div>
      ) : result.orders.length === 0 ? (
        <OrdersEmpty />
      ) : (
        <div className="space-y-4">
          {result.orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
