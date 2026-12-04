import {
  faArrowRotateLeft,
  faHeadset,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons"
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons"

export type FooterLink = {
  name: string
  href: string
  access?: "user" | "guest"
}

export const features = [
  { icon: faTruck, title: "Free Shipping", text: "On orders over 500 EGP" },
  {
    icon: faArrowRotateLeft,
    title: "Easy Returns",
    text: "14-day return policy",
  },
  {
    icon: faShieldHalved,
    title: "Secure Payment",
    text: "100% secure checkout",
  },
  { icon: faHeadset, title: "24/7 Support", text: "Contact us anytime" },
]

export const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Shop",
    links: [
      { name: "All Products", href: "/products" },
      { name: "Categories", href: "/categories" },
      { name: "Brands", href: "/brands" },
      {
        name: "Electronics",
        href: "/products?category=6439d2d167d9aa4ca970649f",
      },
      {
        name: "Men's Fashion",
        href: "/products?category=6439d5b90049ad0b52b90048",
      },
      {
        name: "Women's Fashion",
        href: "/products?category=6439d58a0049ad0b52b9003f",
      },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "My Account", href: "/profile", access: "user" },
      { name: "Order History", href: "/orders", access: "user" },
      { name: "Wishlist", href: "/wishlist" },
      { name: "Shopping Cart", href: "/cart" },
      { name: "Sign In", href: "/login", access: "guest" },
      { name: "Create Account", href: "/register", access: "guest" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Help Center", href: "/help" },
      { name: "Shipping Info", href: "/shipping" },
      { name: "Returns & Refunds", href: "/returns" },
      { name: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
]

export const socials = [
  { icon: faFacebookF, label: "Facebook", href: "#" },
  { icon: faTwitter, label: "Twitter", href: "#" },
  { icon: faInstagram, label: "Instagram", href: "#" },
  { icon: faYoutube, label: "YouTube", href: "#" },
]

