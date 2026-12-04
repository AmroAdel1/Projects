import ProfileInformationForm from "./Forms/ProfileInformationForm"
import ChangePasswordForm from "./Forms/ChangePasswordForm"

type Props = { userId?: string; role?: string; name?: string }

export default function SettingsForms({ userId, role, name }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
        <p className="mt-1 text-sm text-gray-500">
          Update your profile information and change your password
        </p>
      </div>

      <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
        <ProfileInformationForm name={name} />

        <div className="bg-gray-50 p-6 sm:p-8">
          <h3 className="mb-4 font-bold text-gray-900">Account Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">User ID</span>
              <span className="font-mono text-gray-700">{userId ?? "-"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Role</span>
              <span className="rounded-lg bg-primary-100 px-3 py-1 font-medium text-primary-700 capitalize">
                {role ?? "user"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <ChangePasswordForm />
    </div>
  )
}
