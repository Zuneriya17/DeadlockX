import {
  BookOpen,
  Cpu,
  LayoutDashboard,
  ListChecks,
  Network,
} from 'lucide-react'

export const PAGES = {
  OVERVIEW: 'overview',
  SIMULATOR: 'simulator',
  GRAPH: 'graph',
  STEPS: 'steps',
  LEARN: 'learn',
}

export const NAV_ITEMS = [
  {
    id: PAGES.OVERVIEW,
    label: 'Overview',
    icon: LayoutDashboard,
  },
  {
    id: PAGES.SIMULATOR,
    label: 'Simulator',
    icon: Cpu,
  },
  {
    id: PAGES.GRAPH,
    label: 'Resource Allocation Graph',
    icon: Network,
  },
  {
    id: PAGES.STEPS,
    label: 'Execution Steps',
    icon: ListChecks,
  },
  {
    id: PAGES.LEARN,
    label: 'Learn',
    icon: BookOpen,
  },
]
