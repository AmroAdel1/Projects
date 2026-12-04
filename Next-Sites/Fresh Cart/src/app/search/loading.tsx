import LoadingSpinner from "@/components/myComponents/Shared/LoadingSpinner"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <LoadingSpinner label="Searching products..." />
    </div>
  )
}
