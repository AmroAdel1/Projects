import type { Metadata } from "next"
import {
  faBoxOpen,
  faListCheck,
  faMoneyBillTransfer,
  faRotateLeft,
  faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons"
import {
  InfoArticle,
  InfoLayout,
  InfoLink,
} from "@/components/myComponents/Info/Info"

export const metadata: Metadata = {
  title: "Returns & Refunds | FreshCart",
  description: "30-day returns, refunds and exchanges at FreshCart.",
  alternates: { canonical: "/returns" },
}

const articles = [
  {
    icon: faBoxOpen,
    title: "30-Day Return Policy",
    items: [
      "You can return most items within 30 days of delivery.",
      "Choose a full refund or an exchange.",
      "Items must be unused and in their original packaging.",
    ],
  },
  {
    icon: faListCheck,
    title: "How to Return an Item",
    items: [
      <>
        Open <InfoLink href="/orders">My Orders</InfoLink> and find the order.
      </>,
      <>
        Contact support through the <InfoLink href="/contact">contact page</InfoLink>{" "}
        with your order number and the item you want to return.
      </>,
      "Pack the item securely and hand it to the courier we arrange.",
      "We refund or exchange it once we’ve received and checked it.",
    ],
  },
  {
    icon: faMoneyBillTransfer,
    title: "Refunds",
    items: [
      "Refunds go back to your original payment method.",
      "Cash-on-delivery orders are refunded using the method we agree with you when the return is arranged.",
      "Refunds are processed within 5-7 business days after we receive the returned item.",
    ],
  },
  {
    icon: faTriangleExclamation,
    title: "Damaged or Wrong Items",
    items: [
      "Return shipping is free for defective, damaged or incorrect items.",
      "Contact us within 48 hours of delivery and include a photo.",
      "We’ll send a replacement or refund, whichever you prefer.",
    ],
  },
]

export default function ReturnsPage() {
  return (
    <InfoLayout
      crumb="Returns"
      title="Returns & Refunds"
      subtitle="Last updated: December 2026"
      icon={faRotateLeft}
      notice={{
        title: "Hassle-free returns within 30 days",
        text: "If you’re not happy with your purchase, we’ll arrange the return and give you a refund or an exchange.",
      }}
      next={{ href: "/shipping", label: "View Shipping Info" }}
    >
      {articles.map((a, i) => (
        <InfoArticle key={a.title} number={i + 1} {...a} />
      ))}
    </InfoLayout>
  )
}