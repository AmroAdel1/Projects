import ForgotPasswordFlow from "@/components/myComponents/Features/Auth/ForgotPassword/ForgotPasswordFlow"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reset Your Password | FreshCart",
  robots: { index: false, follow: true },
}

export default function ForgetPasswordPage() {
  return <ForgotPasswordFlow />
}
