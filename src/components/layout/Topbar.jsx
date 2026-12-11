import { Menu } from 'lucide-react'
import { NAV_ITEMS } from '../../constants/navigation'

export default function Topbar({ activePage, onOpenMobile }) {
  const currentNav = NAV_ITEMS.find((item) => item.id === activePage)

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#48232F] bg-[#160E13]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#48232F] bg-[#24151C] text-[#FFF1F2] transition-colors hover:border-[#E11D48]/60 hover:bg-[#321C26] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <h1 className="font-display text-base font-bold tracking-tight text-[#FFF1F2] sm:text-lg">
            DeadlockX
          </h1>
          {currentNav && (
            <span className="hidden items-center rounded-md border border-[#48232F] bg-[#24151C] px-2.5 py-0.5 font-mono text-[11px] text-[#A99AA0] sm:inline-flex">
              / {currentNav.label}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
