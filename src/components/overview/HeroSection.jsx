import { ArrowRight, BookOpen, Play } from 'lucide-react'
import { PAGES } from '../../constants/navigation'
import DeadlockVisual from './DeadlockVisual'

export default function HeroSection({ onNavigate }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#48232F] bg-gradient-to-br from-[#24151C]/95 via-[#1B0F15]/95 to-[#160E13]/95 p-6 shadow-xl shadow-black/40 backdrop-blur-xs sm:p-8 lg:p-10">
      {/* Subtle ambient crimson & plum glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E11D48]/14 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-60 w-60 rounded-full bg-[#7E22CE]/10 blur-3xl" />

      <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-4">
            <h2 className="font-display text-3xl leading-[1.12] font-bold tracking-tight text-[#FFF1F2] sm:text-4xl lg:text-[2.75rem]">
              Understand.{' '}
              <span className="bg-gradient-to-r from-[#E11D48] to-[#FB7185] bg-clip-text text-transparent">
                Detect.
              </span>{' '}
              Resolve.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#A99AA0] sm:text-[17px]">
              Explore how deadlocks occur in operating systems through an
              interactive simulation. Configure processes and resources, execute
              the detection algorithm, and understand the results step by step.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate(PAGES.SIMULATOR)}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-[#E11D48] px-5 py-3 text-sm font-semibold text-[#FFF1F2] shadow-lg shadow-[#E11D48]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FB7185] hover:shadow-[#E11D48]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FB7185] active:translate-y-0"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start Simulation</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(PAGES.LEARN)}
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#48232F] bg-[#321C26]/70 px-5 py-3 text-sm font-semibold text-[#FFF1F2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FB7185]/60 hover:bg-[#321C26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] active:translate-y-0"
            >
              <BookOpen className="h-4 w-4 text-[#FB7185]" />
              <span>Explore Concepts</span>
            </button>
          </div>
        </div>

        {/* Right Visual (larger animated process-and-resource network illustration) */}
        <div className="lg:col-span-7">
          <DeadlockVisual />
        </div>
      </div>
    </section>
  )
}
