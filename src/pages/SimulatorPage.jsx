import { useState } from 'react'
import {
  AlertCircle,
  Play,
} from 'lucide-react'
import AvailableVectorBar from '../components/simulator/AvailableVectorBar'
import DetectionResultPanel from '../components/simulator/DetectionResultPanel'
import MatrixTable from '../components/simulator/MatrixTable'
import ResourceInstancesCard from '../components/simulator/ResourceInstancesCard'
import RecoveryPanel from '../components/simulator/RecoveryPanel'
import { detectDeadlock } from '../utils/deadlockDetection'
import {
  addProcessToConfig,
  createDeadlockSampleConfig,
  createEmptyConfig,
  createNoDeadlockSampleConfig,
  removeProcessFromConfig,
  validateSimulatorConfig,
} from '../utils/simulatorConfig'

export default function SimulatorPage({
  config,
  setConfig,
  detectionResult,
  setDetectionResult,
}) {
  const processCount = config.allocation.length
  const resourceCount = config.totalResources.length

  const validation = validateSimulatorConfig(config)
  const [showValidation, setShowValidation] = useState(false)
  const [recoveryNotice, setRecoveryNotice] = useState('')

  const updateConfig = (updater) => {
    setDetectionResult(null)
    setRecoveryNotice('')
    setShowValidation(false)
    setConfig((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      return { ...next, terminatedProcesses: [] }
    })
  }

  const handleTotalChange = (colIdx, rawValue) => {
    const parsed = rawValue === '' ? '' : Number(rawValue)
    updateConfig((prev) => ({
      ...prev,
      totalResources: prev.totalResources.map((val, idx) =>
        idx === colIdx ? parsed : val
      ),
    }))
  }

  const handleMatrixChange = (matrixKey, rowIdx, colIdx, rawValue) => {
    const parsed = rawValue === '' ? '' : Number(rawValue)
    updateConfig((prev) => ({
      ...prev,
      [matrixKey]: prev[matrixKey].map((row, r) =>
        r === rowIdx
          ? row.map((cell, c) => (c === colIdx ? parsed : cell))
          : row
      ),
    }))
  }

  const handleAddProcess = () => updateConfig((prev) => addProcessToConfig(prev))
  const handleRemoveProcess = (idx) =>
    updateConfig((prev) => removeProcessFromConfig(prev, idx))


  const resizeCount = (kind, raw) => {
    const count = Math.max(0, Math.min(20, Number.parseInt(raw, 10) || 0))
    updateConfig((prev) => {
      if (kind === 'process') {
        const allocation = Array.from({ length: count }, (_, i) => prev.allocation[i] || Array(prev.totalResources.length).fill(''))
        const request = Array.from({ length: count }, (_, i) => prev.request[i] || Array(prev.totalResources.length).fill(''))
        return { ...prev, allocation, request }
      }
      const totalResources = Array.from({ length: count }, (_, i) => prev.totalResources[i] ?? '')
      return { ...prev, totalResources, allocation: prev.allocation.map(row => Array.from({ length: count }, (_, i) => row[i] ?? '')), request: prev.request.map(row => Array.from({ length: count }, (_, i) => row[i] ?? '')) }
    })
  }

  const handleLoadNoDeadlockCase = () => {
    setDetectionResult(null)
    setRecoveryNotice('')
    setConfig(createNoDeadlockSampleConfig())
  }

  const handleLoadDeadlockCase = () => {
    setDetectionResult(null)
    setRecoveryNotice('')
    setConfig(createDeadlockSampleConfig())
  }

  const handleReset = () => {
    setDetectionResult(null)
    setRecoveryNotice('')
    setShowValidation(false)
    setConfig(createEmptyConfig(0, 0))
  }

  const handleDetectDeadlock = () => {
    const currentValidation = validateSimulatorConfig(config)
    if (!currentValidation.isValid) {
      setShowValidation(true)
      setDetectionResult(null)
      return
    }
    setShowValidation(false)
    const result = detectDeadlock(config)
    setRecoveryNotice('')
    setDetectionResult(result)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#48232F] pb-5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#FFF1F2] sm:text-3xl">Simulator</h2>
        <div className="flex items-center gap-2">
          <details className="relative">
            <summary className="cursor-pointer list-none rounded-xl border border-[#48232F] bg-[#24151C] px-3.5 py-2 text-xs font-semibold text-[#FFF1F2]">Load sample</summary>
            <div className="absolute right-0 z-20 mt-2 grid min-w-48 gap-1 rounded-xl border border-[#48232F] bg-[#160E13] p-2 shadow-xl">
              <button type="button" onClick={handleLoadNoDeadlockCase} className="rounded-lg px-3 py-2 text-left text-xs text-[#FFF1F2] hover:bg-[#321C26]">No deadlock example</button>
              <button type="button" onClick={handleLoadDeadlockCase} className="rounded-lg px-3 py-2 text-left text-xs text-[#FFF1F2] hover:bg-[#321C26]">Deadlock example</button>
            </div>
          </details>
          <button type="button" onClick={handleReset} className="rounded-xl border border-[#48232F] bg-[#24151C] px-3.5 py-2 text-xs font-semibold text-[#FFF1F2] hover:border-[#FB7185]/60">Clear</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-4 text-sm text-[#FFF1F2]">
          Number of Processes
          <input type="number" min="0" max="20" value={processCount || ''} onChange={(e) => resizeCount('process', e.target.value)} placeholder="Enter count" className="mt-2 w-full rounded-lg border border-[#48232F] bg-[#160E13] px-3 py-2 font-mono text-[#FFF1F2] outline-none focus:border-[#FB7185]" />
        </label>
        <label className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-4 text-sm text-[#FFF1F2]">
          Number of Resource Types
          <input type="number" min="0" max="20" value={resourceCount || ''} onChange={(e) => resizeCount('resource', e.target.value)} placeholder="Enter count" className="mt-2 w-full rounded-lg border border-[#48232F] bg-[#160E13] px-3 py-2 font-mono text-[#FFF1F2] outline-none focus:border-[#38BDF8]" />
        </label>
      </div>

      {/* Validation Error Alert */}
      {showValidation && !validation.isValid && (
        <div
          role="alert"
          className="rounded-2xl border border-[#FB7185]/60 bg-[#321C26]/95 p-4 shadow-md shadow-[#E11D48]/10 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FB7185]" />
            <div className="space-y-1.5">
              <h3 className="font-display text-sm font-semibold text-[#FFF1F2]">
                Configuration Validation Error
              </h3>
              <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#FFF1F2]/90">
                {validation.errors.map((err, index) => (
                  <li key={`${err}-${index}`}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Available Vector Readout */}
      <AvailableVectorBar
        totalResources={config.totalResources}
        allocated={validation.allocated}
        available={validation.available}
        isValid={validation.isValid}
      />

      {/* Total Resources Editor */}
      <ResourceInstancesCard
        totalResources={config.totalResources}
        allocated={validation.allocated}
        available={validation.available}
        totalErrors={validation.totalErrors}
        resourceOverallocated={validation.resourceOverallocated}
        onTotalChange={handleTotalChange}
      />

      {/* Allocation & Request Matrices */}
      <div className="grid gap-6 xl:grid-cols-2">
        <MatrixTable
          title="Allocation Matrix"
          subtitle="Resource instances currently held by each process"
          badge="Alloc[i][j]"
          accentColor="#38BDF8"
          matrix={config.allocation}
          resourceCount={resourceCount}
          cellErrors={validation.allocationCellErrors}
          resourceOverallocated={validation.resourceOverallocated}
          columnTotals={validation.allocated}
          totalResources={config.totalResources}
          onCellChange={(r, c, val) =>
            handleMatrixChange('allocation', r, c, val)
          }
          onAddProcess={handleAddProcess}
          onRemoveProcess={handleRemoveProcess}
        />

        <MatrixTable
          title="Request Matrix"
          subtitle="Additional resource instances currently requested by each process"
          badge="Req[i][j]"
          accentColor="#FB7185"
          matrix={config.request}
          resourceCount={resourceCount}
          cellErrors={validation.requestCellErrors}
          onCellChange={(r, c, val) => handleMatrixChange('request', r, c, val)}
          onAddProcess={handleAddProcess}
          onRemoveProcess={handleRemoveProcess}
        />
      </div>

      {/* Detect Deadlock Action Bar */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-base font-semibold text-[#FFF1F2]">
            Run Deadlock Detection
          </h3>

        </div>

        <button
          type="button"
          onClick={handleDetectDeadlock}
          disabled={processCount < 1 || resourceCount < 1}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#E11D48] px-6 py-3 text-sm font-semibold text-[#FFF1F2] shadow-lg shadow-[#E11D48]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FB7185] hover:shadow-[#E11D48]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FB7185] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 sm:w-auto"
        >
          <Play className="h-4 w-4 fill-current" />
          <span>Detect Deadlock</span>
        </button>
      </div>

      {/* Step-by-Step Detection Results */}
      {detectionResult && <DetectionResultPanel result={detectionResult} />}

      {detectionResult?.isDeadlocked && (
        <RecoveryPanel
          config={config}
          result={detectionResult}
          onRecovered={(nextConfig, nextResult, message) => {
            setConfig(nextConfig)
            setDetectionResult(nextResult)
            setRecoveryNotice(message)
          }}
        />
      )}

      {recoveryNotice && (
        <div className="rounded-xl border border-[#34D399]/40 bg-[#34D399]/10 px-4 py-3 text-sm font-medium text-[#34D399]">
          {recoveryNotice}
        </div>
      )}
    </div>
  )
}
