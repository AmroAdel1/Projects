import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { features } from "./data/footerData"

export default function FooterFeatures() {
  return (
    <div className="border-y border-primary-100 bg-primary-50">
      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100">
                <FontAwesomeIcon
                  icon={feature.icon}
                  className="text-lg text-primary-600"
                />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-500">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
