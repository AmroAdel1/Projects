import { redirect } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUser } from "@fortawesome/free-solid-svg-icons"
import { getAccessToken } from "@/lib/tokens/getAccessToken"
import ProfileNav from "@/components/myComponents/Features/Profile/ProfileNav"
import PageHero from "@/components/myComponents/Shared/PageHero"

export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  if (!(await getAccessToken())) redirect("/login?callbackUrl=/profile")

  return (
    <div className="min-h-screen bg-gray-50/50">
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "My Account" }]}
        title="My Account"
        description="Manage your addresses and account settings"
        icon={<FontAwesomeIcon icon={faUser} className="text-3xl" />}
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <aside className="w-full shrink-0 lg:w-72">
            <ProfileNav />
          </aside>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
