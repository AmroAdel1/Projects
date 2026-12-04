import type { Metadata } from "next"
import Link from "next/link"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faBox,
  faChevronDown,
  faCircleQuestion,
  faHeadset,
  faRotateLeft,
  faTruck,
  faUser,
} from "@fortawesome/free-solid-svg-icons"
import {
  InfoArticle,
  InfoIconBox,
  InfoLayout,
  InfoLink,
} from "@/components/myComponents/Info/Info"

export const metadata: Metadata = {
  title: "Help Center | FreshCart",
  description:
    "Answers about orders, delivery, returns and your FreshCart account.",
  alternates: { canonical: "/help" },
}

const topics = [
  { href: "/track-order", icon: faBox, title: "Track an order", text: "See where your order is" },
  { href: "/shipping", icon: faTruck, title: "Shipping", text: "Costs and delivery times" },
  { href: "/returns", icon: faRotateLeft, title: "Returns", text: "30-day returns and refunds" },
  { href: "/profile/settings", icon: faUser, title: "Your account", text: "Profile, password, addresses" },
]

const faqs = [
  {
    q: "How much does delivery cost?",
    a: "Delivery is free on orders of 500 EGP or more, and 50 EGP below that.",
  },
  {
    q: "How long will my order take?",
    a: "Standard delivery takes 3-5 business days. Express delivery (1-2 business days) is available in selected areas.",
  },
  {
    q: "Can I pay when the order arrives?",
    a: "Yes. Choose Cash on Delivery at checkout, or pay online with a card.",
  },
  {
    q: "Do I need an account to shop?",
    a: "No. You can browse and fill your cart without one. You only need to sign in to check out.",
  },
  {
    q: "How do I return something?",
    a: "You have 30 days from delivery. Contact us with your order number and we’ll arrange the return.",
  },
  {
    q: "I forgot my password",
    a: "Use the Forgot password link on the sign-in page. We’ll email you a 6-digit code to reset it.",
  },
]

export default function HelpPage() {
  return (
    <InfoLayout
      crumb="Help Center"
      title="Help Center"
      subtitle="Quick answers to common questions"
      icon={faCircleQuestion}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
        {topics.map(({ href, icon, title, text }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-100 hover:shadow-lg"
          >
            <InfoIconBox icon={icon} />
            <div>
              <h3 className="font-bold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </Link>
        ))}
      </div>

      <InfoArticle
        icon={faCircleQuestion}
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        className="lg:col-span-2"
      >
        <div className="divide-y divide-gray-100">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group/faq py-3">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-gray-900 [&::-webkit-details-marker]:hidden">
                {q}
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="text-xs text-gray-400 transition-transform group-open/faq:rotate-180"
                />
              </summary>
              <p className="mt-2">{a}</p>
            </details>
          ))}
        </div>
      </InfoArticle>

      <InfoArticle
        icon={faHeadset}
        eyebrow="Support"
        title="Still Need Help?"
        className="lg:col-span-2"
      >
        <p>
          Our team is here 24/7.{" "}
          <InfoLink href="/contact">Contact support</InfoLink>.
        </p>
      </InfoArticle>
    </InfoLayout>
  )
}