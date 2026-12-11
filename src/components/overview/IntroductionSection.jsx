import { Hourglass, Lock, RefreshCw, ShieldOff } from 'lucide-react'

const CONDITIONS = [
  {
    number: '01',
    title: 'Mutual Exclusion',
    description:
      'At least one resource must be held in a non-shareable mode, meaning only one process can use a resource instance at a time.',
    icon: Lock,
    accent: '#E11D48',
    surfaceClass: 'from-[#E11D48]/12 to-transparent',
  },
  {
    number: '02',
    title: 'Hold and Wait',
    description:
      'A process holds at least one resource it has already been allocated while waiting to acquire additional resources held by others.',
    icon: Hourglass,
    accent: '#F59E0B',
    surfaceClass: 'from-[#F59E0B]/12 to-transparent',
  },
  {
    number: '03',
    title: 'No Preemption',
    description:
      'Resources cannot be forcibly taken away from a process; they are released only voluntarily once the process completes its task.',
    icon: ShieldOff,
    accent: '#38BDF8',
    surfaceClass: 'from-[#38BDF8]/12 to-transparent',
  },
  {
    number: '04',
    title: 'Circular Wait',
    description:
      'A closed chain of processes exists in which each process is waiting for a resource currently held by the next process in the chain.',
    icon: RefreshCw,
    accent: '#FB7185',
    surfaceClass: 'from-[#FB7185]/12 to-transparent',
  },
]

export default function IntroductionSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="rounded-2xl border border-[#48232F] bg-[#24151C]/90 p-6 shadow-lg shadow-black/30 sm:p-8"
    >
      <div className="max-w-3xl space-y-3">
        <h3
          id="intro-heading"
          className="font-display text-2xl font-bold tracking-tight text-[#FFF1F2] sm:text-3xl"
        >
          What is Deadlock Detection?
        </h3>
        <p className="text-sm leading-relaxed text-[#A99AA0] sm:text-base">
          Deadlock detection is an operating system technique used to identify
          whether a group of processes is stuck waiting for resources held by
          one another. The operating system examines resource allocation and
          outstanding requests to determine whether a deadlock exists.
        </p>
      </div>

      {/* Four Necessary Conditions */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#48232F] pb-3">
          <h4 className="font-display text-base font-semibold text-[#FFF1F2]">
            Four Necessary Conditions for Deadlock
          </h4>
          <span className="font-mono text-xs text-[#A99AA0]">
            All 4 must hold simultaneously
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CONDITIONS.map((condition) => {
            const Icon = condition.icon
            return (
              <article
                key={condition.title}
                className={`relative overflow-hidden rounded-xl border border-[#48232F] bg-gradient-to-b ${condition.surfaceClass} bg-[#321C26]/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E11D48]/50`}
              >
                {/* Top accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: condition.accent }}
                />

                <div className="mb-4 flex items-center justify-between pt-1">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#48232F] bg-[#160E13]"
                    style={{ color: condition.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#A99AA0]">
                    {condition.number}
                  </span>
                </div>

                <h5 className="font-display text-base font-semibold text-[#FFF1F2]">
                  {condition.title}
                </h5>

                <p className="mt-2 text-sm leading-relaxed text-[#A99AA0]">
                  {condition.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
