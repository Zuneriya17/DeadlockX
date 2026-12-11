import { ShieldAlert, X } from 'lucide-react'
import { NAV_ITEMS, PAGES } from '../../constants/navigation'

function SidebarContent({ activePage, onNavigate, onCloseMobile }) {
  return (
    <div className="flex h-full flex-col bg-[#160E13] text-[#FFF1F2]">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-[#48232F] px-5">
        <button
          type="button"
          onClick={() => {
            onNavigate(PAGES.OVERVIEW)
            onCloseMobile?.()
          }}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E11D48]/40 bg-gradient-to-br from-[#E11D48]/25 to-[#321C26] text-[#FB7185] shadow-sm shadow-[#E11D48]/10 transition-colors group-hover:border-[#FB7185]/60">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[#FFF1F2]">
            DeadlockX
          </span>
        </button>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg border border-[#48232F] bg-[#24151C] p-1.5 text-[#A99AA0] transition-colors hover:border-[#E11D48]/50 hover:text-[#FFF1F2] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation Section */}
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <nav aria-label="Primary Navigation" className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id)
                  onCloseMobile?.()
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                  isActive
                    ? 'border border-[#E11D48]/45 bg-gradient-to-r from-[#E11D48]/20 via-[#321C26] to-[#24151C] text-[#FFF1F2] shadow-sm shadow-[#E11D48]/10'
                    : 'border border-transparent text-[#A99AA0] hover:border-[#48232F] hover:bg-[#24151C]/80 hover:text-[#FFF1F2]'
                }`}
              >
                {/* Active left crimson indicator */}
                <span
                  className={`absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E11D48] opacity-100'
                      : 'bg-[#FB7185] opacity-0 group-hover:opacity-40'
                  }`}
                />

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                    isActive
                      ? 'border-[#E11D48]/40 bg-[#E11D48]/15 text-[#FB7185]'
                      : 'border-[#48232F]/70 bg-[#24151C] text-[#A99AA0] group-hover:border-[#48232F] group-hover:text-[#FB7185]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-[#48232F]">
        <SidebarContent activePage={activePage} onNavigate={onNavigate} />
      </aside>

      {/* Mobile / Tablet slide-over drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={onCloseMobile}
          className={`fixed inset-0 bg-[#100A0D]/80 backdrop-blur-xs transition-opacity duration-200 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r border-[#48232F] shadow-2xl shadow-black/60 transition-transform duration-200 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <SidebarContent
            activePage={activePage}
            onNavigate={onNavigate}
            onCloseMobile={onCloseMobile}
          />
        </aside>
      </div>
    </>
  )
}
