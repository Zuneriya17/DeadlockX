import { useState } from 'react'
import { PAGES } from '../../constants/navigation'
import AnimatedOsBackground from './AnimatedOsBackground'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function DashboardLayout({ activePage, onNavigate, children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isOverview = activePage === PAGES.OVERVIEW

  return (
    <div className="min-h-screen bg-[#100A0D] text-[#FFF1F2]">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <Topbar
          activePage={activePage}
          onOpenMobile={() => setMobileOpen(true)}
        />

        <main className="bg-crimson-grid relative flex-1">
          <AnimatedOsBackground subtle={!isOverview} />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
