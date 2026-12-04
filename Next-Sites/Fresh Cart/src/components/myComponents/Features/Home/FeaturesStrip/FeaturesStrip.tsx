import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import Reveal from "@/components/myComponents/Shared/Reveal"
import { features } from "@/components/myComponents/Features/Home/data/home"

export default function FeaturesStrip() {
  return (
    <section className="bg-gray-50 py-8">
      <div className="container mx-auto">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, text, icon, tone }, index) => (
            <Reveal
              key={title}
              delay={index * 0.1}
              className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${tone}`}
              >
                <FontAwesomeIcon icon={icon} className="text-xl" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{title}</p>
                <p className="text-xs text-gray-500">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
