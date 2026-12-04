import type { Metadata } from "next"
import { getLoggedUserAddresses } from "@/actions/addresses/addresses.actions"
import AddressesManager from "@/components/myComponents/Features/Profile/AddressesManager"

export const metadata: Metadata = {
  title: "My Addresses | FreshCart",
  robots: { index: false, follow: false },
}

export default async function AddressesPage() {
  const addresses = await getLoggedUserAddresses()
  return (
    <AddressesManager key={JSON.stringify(addresses)} initial={addresses} />
  )
}
