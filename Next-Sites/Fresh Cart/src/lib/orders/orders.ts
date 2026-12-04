import { Order } from "@/types/orders/orders.types"
import {
  faCircleCheck,
  faClock,
  faTruck,
} from "@fortawesome/free-solid-svg-icons"

export type OrderStatus = "processing" | "shipped" | "delivered"

export const orderStatus = (o: Order): OrderStatus =>
  o.isDelivered ? "delivered" : o.isPaid ? "shipped" : "processing"

export const STATUS = {
  processing: {
    label: "Processing",
    icon: faClock,
    badge: "bg-amber-100",
    text: "text-amber-600",
    summary: "bg-amber-100 border-amber-200",
    summaryIcon: "bg-amber-500",
  },
  shipped: {
    label: "On the way",
    icon: faTruck,
    badge: "bg-blue-100",
    text: "text-blue-600",
    summary: "bg-blue-100 border-blue-200",
    summaryIcon: "bg-blue-500",
  },
  delivered: {
    label: "Delivered",
    icon: faCircleCheck,
    badge: "bg-green-100",
    text: "text-green-600",
    summary: "bg-green-100 border-green-200",
    summaryIcon: "bg-green-500",
  },
} as const

export const orderDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Africa/Cairo",
  })

export const itemCount = (order: Order) =>
  order.cartItems.reduce((total, cartItem) => total + cartItem.count, 0)
