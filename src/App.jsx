import { useState } from 'react'
import DashboardLayout from './components/layout/DashboardLayout'
import { PAGES } from './constants/navigation'
import ExecutionStepsPage from './pages/ExecutionStepsPage'
import GraphPage from './pages/GraphPage'
import LearnPage from './pages/LearnPage'
import OverviewPage from './pages/OverviewPage'
import SimulatorPage from './pages/SimulatorPage'
import { createEmptyConfig } from './utils/simulatorConfig'

export default function App() {
  const [activePage, setActivePage] = useState(PAGES.OVERVIEW)
  const [simulatorConfig, setSimulatorConfig] = useState(() =>
    createEmptyConfig()
  )
  const [detectionResult, setDetectionResult] = useState(null)

  const handleNavigate = (pageId) => {
    setActivePage(pageId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch (activePage) {
      case PAGES.OVERVIEW:
        return <OverviewPage onNavigate={handleNavigate} />
      case PAGES.SIMULATOR:
        return (
          <SimulatorPage
            config={simulatorConfig}
            setConfig={setSimulatorConfig}
            detectionResult={detectionResult}
            setDetectionResult={setDetectionResult}
          />
        )
      case PAGES.GRAPH:
        return (
          <GraphPage
            config={simulatorConfig}
            detectionResult={detectionResult}
            setDetectionResult={setDetectionResult}
            onNavigate={handleNavigate}
          />
        )
      case PAGES.STEPS:
        return (
          <ExecutionStepsPage
            detectionResult={detectionResult}
            onNavigate={handleNavigate}
          />
        )
      case PAGES.LEARN:
        return <LearnPage />
      default:
        return <OverviewPage onNavigate={handleNavigate} />
    }
  }

  return (
    <DashboardLayout activePage={activePage} onNavigate={handleNavigate}>
      {renderPage()}
    </DashboardLayout>
  )
}
