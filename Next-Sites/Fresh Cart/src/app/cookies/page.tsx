import type { Metadata } from "next"
import {
  faBan,
  faCookie,
  faCookieBite,
  faEnvelope,
  faGear,
  faRotate,
  faSliders,
} from "@fortawesome/free-solid-svg-icons"
import {
  InfoArticle,
  InfoLayout,
  infoLinkClass,
} from "@/components/myComponents/Info/Info"

export const metadata: Metadata = {
  title: "Cookie Policy | FreshCart",
  description: "How FreshCart uses cookies and browser storage.",
  alternates: { canonical: "/cookies" },
}

export default function CookiesPage() {
  return (
    <InfoLayout
      crumb="Cookies"
      title="Cookie Policy"
      subtitle="Last updated: December 2026"
      icon={faCookieBite}
      notice={{
        title: "We keep it minimal",
        text: "We only use cookies and browser storage that make FreshCart work. We don’t use advertising cookies.",
      }}
      next={{ href: "/privacy", label: "View Privacy Policy" }}
    >
      <InfoArticle number={1} icon={faCookie} title="What Are Cookies?">
        <p>
          Cookies are small text files a website stores in your browser. Similar
          technology, such as browser storage, lets a site remember things
          between visits.
        </p>
      </InfoArticle>

      <InfoArticle
        number={2}
        icon={faGear}
        title="What We Use"
        items={[
          {
            label: "Session cookie",
            text: "Keeps you signed in. It is essential for your account to work.",
          },
          {
            label: "Browser storage",
            text: "Remembers your cart and wishlist while you are signed out, so they are still there when you come back.",
          },
          {
            label: "Stripe",
            text: "Our payment provider may set its own cookies on its secure payment page when you pay online.",
          },
        ]}
      />

      <InfoArticle number={3} icon={faBan} title="What We Don’t Do">
        <p>
          We don’t use advertising cookies, and we don’t sell information
          collected through cookies.
        </p>
      </InfoArticle>

      <InfoArticle
        number={4}
        icon={faSliders}
        title="Managing Cookies"
        items={[
          "You can block or delete cookies in your browser settings.",
          "Blocking the session cookie means you won’t be able to stay signed in.",
          "Clearing site data removes a saved guest cart and wishlist.",
        ]}
      />

      <InfoArticle number={5} icon={faRotate} title="Changes to This Policy">
        <p>
          We may update this policy as the site changes. Last updated: December
          2026.
        </p>
      </InfoArticle>

      <InfoArticle number={6} icon={faEnvelope} title="Contact Us">
        <p>
          Questions about cookies? Contact us at{" "}
          <a href="mailto:privacy@freshcart.com" className={infoLinkClass}>
            privacy@freshcart.com
          </a>
        </p>
      </InfoArticle>
    </InfoLayout>
  )
}