import {
  faTruck,
  faShieldHalved,
  faArrowRotateLeft,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons"

import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons"
import { faLeaf, faTag } from "@fortawesome/free-solid-svg-icons"

export const heroSlides = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    image: "/home-slider.png",
    primary: {
      label: "Shop Now",
      href: "/products",
      textColor: "text-green-500",
    },
    secondary: { label: "View Deals", href: "/deals" },
  },
  {
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    image: "/home-slider.png",
    primary: {
      label: "Shop Now",
      href: "/products",
      textColor: "text-blue-500",
    },
    secondary: { label: "Learn More", href: "/about" },
  },
  {
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    image: "/home-slider.png",
    primary: {
      label: "Order Now",
      href: "/products",
      textColor: "text-purple-500",
    },
    secondary: { label: "Delivery Info", href: "/delivery" },
  },
]

export const features = [
  {
    icon: faTruck,
    title: "Free Shipping",
    text: "On orders over 500 EGP",
    tone: "bg-blue-50 text-blue-500",
  },
  {
    icon: faShieldHalved,
    title: "Secure Payment",
    text: "100% secure transactions",
    tone: "bg-emerald-50 text-emerald-500",
  },
  {
    icon: faArrowRotateLeft,
    title: "Easy Returns",
    text: "14-day return policy",
    tone: "bg-orange-50 text-orange-500",
  },
  {
    icon: faHeadset,
    title: "24/7 Support",
    text: "Dedicated support team",
    tone: "bg-purple-50 text-purple-500",
  },
]

export const promos = [
  {
    emoji: "🔥",
    badge: "Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    cta: "Shop Now",
    href: "/products",
    gradient: "from-emerald-500 to-emerald-700",
    buttonText: "text-emerald-600",
  },
  {
    emoji: "✨",
    badge: "New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    cta: "Explore Now",
    href: "/products?sort=newest",
    gradient: "from-orange-400 to-rose-500",
    buttonText: "text-orange-500",
  },
]

export const newsletterPerks = [
  { icon: faLeaf, label: "Fresh Picks Weekly" },
  { icon: faTruck, label: "Free Delivery Codes" },
  { icon: faTag, label: "Members-Only Deals" },
]

export const appStores = [
  { icon: faApple, small: "Download on", name: "App Store", href: "#" },
  { icon: faGooglePlay, small: "Get it on", name: "Google Play", href: "#" },
]
