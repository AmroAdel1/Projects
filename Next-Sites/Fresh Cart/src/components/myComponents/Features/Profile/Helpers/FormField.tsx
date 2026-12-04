export const input = (hasError: boolean) =>
  `w-full rounded-xl border px-4 py-3 outline-none transition-all focus:ring-2 ${
    hasError
      ? "border-red-300 focus:ring-red-100"
      : "border-gray-200 focus:border-primary-500 focus:ring-primary-500/20"
  }`

export function Err({ message }: { message?: string }) {
  if (!message) return null

  return (
    <p role="alert" className="mt-1 text-sm text-red-500">
      *{message}
    </p>
  )
}
