import type { Metadata } from "next"
import {
  faClock,
  faEnvelope,
  faHandHoldingDollar,
  faLocationDot,
  faTag,
  faTriangleExclamation,
  faTruck,
} from "@fortawesome/free-solid-svg-icons"
import {
  InfoArticle,
  InfoLayout,
  InfoLink,
} from "@/components/myComponents/Info/Info"

export const metadata: Metadata = {
  title: "Shipping & Delivery | FreshCart",
  description: "Delivery costs, times and options at FreshCart.",
  alternates: { canonical: "/shipping" },
}

const articles = [
  {
    icon: faTag,
    title: "Delivery Costs",
    items: [
      "Delivery is free on orders of 500 EGP or more.",
      "Orders below 500 EGP are charged 50 EGP for delivery.",
    ],
  },
  {
    icon: faClock,
    title: "Delivery Times",
    items: [
      { label: "Standard", text: "3-5 business days." },
      { label: "Express", text: "1-2 business days, available in selected areas." },
      "Delivery times are estimates and are not guaranteed.",
    ],
  },
  {
    icon: faLocationDot,
    title: "Delivery Address",
    items: [
      "We deliver to the shipping address you provide at checkout.",
      "Check your address and phone number before placing your order so the courier can reach you.",
    ],
  },
  {
    icon: faHandHoldingDollar,
    title: "Payment",
    items: [
      { label: "Cash on Delivery", text: "Pay when your order arrives." },
      { label: "Card", text: "Pay securely online at checkout." },
    ],
  },
  {
    icon: faEnvelope,
    title: "Order Updates",
    items: [
      "We email you order confirmations and shipping updates.",
      <>
        Check where your order is any time with{" "}
        <InfoLink href="/track-order">Track Order</InfoLink>.
      </>,
    ],
  },
  {
    icon: faTriangleExclamation,
    title: "Damaged or Wrong Items",
    items: [
      "Contact us within 48 hours of delivery and include a photo.",
      <>
        Return shipping is free for these items. See our{" "}
        <InfoLink href="/returns">returns policy</InfoLink>.
      </>,
    ],
  },
]

export default function ShippingPage() {
  return (
    <InfoLayout
      crumb="Shipping"
      title="Shipping & Delivery"
      subtitle="Last updated: December 2026"
      icon={faTruck}
      notice={{
        title: "Free delivery on orders of 500 EGP or more",
        text: "Below that, delivery costs 50 EGP. Standard delivery takes 3-5 business days, with express available in selected areas.",
      }}
      next={{ href: "/returns", label: "View Returns Policy" }}
    >
      {articles.map((a, i) => (
        <InfoArticle key={a.title} number={i + 1} {...a} />
      ))}
    </InfoLayout>
  )
}