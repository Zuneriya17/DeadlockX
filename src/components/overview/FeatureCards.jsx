import { ListOrdered, Network, SlidersHorizontal } from 'lucide-react'

const FEATURES = [
  {
    title: 'Configure Your System',
    description:
      'Define processes, resource types, allocations, and outstanding requests.',
    icon: SlidersHorizontal,
    accentColor: '#E11D48',
  },
  {
    title: 'Visualize Deadlocks',
    description:
      'Explore the relationship between processes and resources through a resource allocation graph.',
    icon: Network,
    accentColor: '#38BDF8',
  },
  {
    title: 'Step-by-Step Detection',
    description:
      'Follow the detection algorithm as it evaluates resource availability and identifies deadlocked processes.',
    icon: ListOrdered,
    accentColor: '#F59E0B',
  },
]

export default function FeatureCards() {
  return (
    <section aria-label="Core Features">
      <div className="grid gap-5 md:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon
          return (
            <article
              key={feature.title}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-6 shadow-md shadow-black/30 transition-all duration-200 hover:-translate-y-1 hover:border-[#E11D48]/60 hover:bg-[#321C26]/80 hover:shadow-lg hover:shadow-[#E11D48]/10"
            >
              <div>
                <div
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#48232F] bg-[#160E13] transition-colors duration-200 group-hover:border-[#E11D48]/50"
                  style={{ color: feature.accentColor }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-display text-lg font-semibold text-[#FFF1F2] transition-colors group-hover:text-white">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A99AA0]">
                  {feature.description}
                </p>
              </div>

              <div className="mt-5 h-0.5 w-10 rounded-full bg-[#48232F] transition-all duration-200 group-hover:w-16 group-hover:bg-[#E11D48]" />
            </article>
          )
        })}
      </div>
    </section>
  )
}
