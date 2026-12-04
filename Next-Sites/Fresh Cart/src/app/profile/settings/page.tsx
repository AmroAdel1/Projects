import type { Metadata } from "next"
import { verifyToken } from "@/actions/auth/auth.actions"
import SettingsForms from "@/components/myComponents/Features/Profile/SettingsForms"

export const metadata: Metadata = {
  title: "Account Settings | FreshCart",
  robots: { index: false, follow: false },
}

export default async function SettingsPage() {
  const result = await verifyToken()
  const decoded = "decoded" in result ? result.decoded : undefined
  return (
    <SettingsForms
      userId={decoded?.id}
      role={decoded?.role}
      name={decoded?.name}
    />
  )
}
