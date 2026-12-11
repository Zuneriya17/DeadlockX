import {
  AlertCircle,
  ArrowRight,
  Play,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import ResourceAllocationGraph from '../components/graph/ResourceAllocationGraph'
import { PAGES } from '../constants/navigation'
import { detectDeadlock } from '../utils/deadlockDetection'
import { validateSimulatorConfig } from '../utils/simulatorConfig'

export default function GraphPage({
  config,
  detectionResult,
  setDetectionResult,
  onNavigate,
}) {
  const validation = validateSimulatorConfig(config)
  const hasDetection = Boolean(detectionResult && detectionResult.valid)

  const handleRunDetection = () => {
    if (!validation.isValid) {
      setDetectionResult(null)
      return
    }
    setDetectionResult(detectDeadlock(config))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#48232F] pb-5 lg:flex-row lg:items-end">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#FFF1F2] sm:text-3xl">
            Resource Allocation Graph
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#A99AA0]">
            Interactive bipartite graph showing live processes, multi-instance
            resources, allocation edges, and request edges from the Simulator.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRunDetection}
            disabled={!validation.isValid}
            className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-4 py-2 text-xs font-semibold text-[#FFF1F2] shadow-md shadow-[#E11D48]/20 transition-colors hover:bg-[#FB7185] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Detect Deadlock</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(PAGES.SIMULATOR)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#48232F] bg-[#24151C] px-4 py-2 text-xs font-semibold text-[#FFF1F2] transition-colors hover:border-[#FB7185]/60 hover:bg-[#321C26]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Edit in Simulator</span>
          </button>
        </div>
      </div>

      {/* Detection / Validation Status Banner */}
      {!validation.isValid ? (
        <div
          role="alert"
          className="flex flex-col justify-between gap-3 rounded-2xl border border-[#FB7185]/60 bg-[#321C26]/95 p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FB7185]" />
            <div>
              <p className="font-display text-sm font-semibold text-[#FFF1F2]">
                Simulator Configuration Has Validation Errors
              </p>
              <p className="mt-0.5 text-xs text-[#A99AA0]">
                {validation.errors[0]}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(PAGES.SIMULATOR)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#FB7185]/50 bg-[#160E13] px-3.5 py-2 text-xs font-semibold text-[#FB7185] hover:bg-[#24151C]"
          >
            <span>Fix in Simulator</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : hasDetection ? (
        <div
          className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
            detectionResult.isDeadlocked
              ? 'border-[#E11D48]/60 bg-gradient-to-r from-[#E11D48]/20 via-[#321C26] to-[#24151C]'
              : 'border-[#34D399]/45 bg-gradient-to-r from-[#34D399]/15 via-[#160E13] to-[#24151C]'
          }`}
        >
          <div className="flex items-center gap-3">
            {detectionResult.isDeadlocked ? (
              <ShieldAlert className="h-5 w-5 shrink-0 text-[#FB7185]" />
            ) : (
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#34D399]" />
            )}
            <div>
              <p
                className={`font-display text-sm font-bold ${
                  detectionResult.isDeadlocked
                    ? 'text-[#FB7185]'
                    : 'text-[#34D399]'
                }`}
              >
                {detectionResult.isDeadlocked
                  ? `Deadlock Detected: ${detectionResult.deadlockedProcesses.join(', ')}`
                  : 'No Deadlock Detected — All Processes Completed'}
              </p>
              <p className="text-xs text-[#A99AA0]">
                {detectionResult.isDeadlocked
                  ? 'Deadlocked processes and their associated allocations and requests are highlighted below.'
                  : 'Every process satisfied its resource requests in the detection algorithm.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate(PAGES.STEPS)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#48232F] bg-[#160E13] px-3.5 py-2 text-xs font-semibold text-[#FFF1F2] transition-colors hover:border-[#FB7185]/60"
          >
            <span>View Execution Steps</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#FB7185]" />
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#48232F] bg-[#24151C]/90 px-5 py-3.5">
          <p className="text-xs text-[#A99AA0]">
            Showing the current system topology. Run{' '}
            <strong className="text-[#FFF1F2]">Detect Deadlock</strong> to
            highlight deadlocked processes and dependencies.
          </p>
          <span className="font-mono text-[11px] text-[#A99AA0]">
            Awaiting detection run
          </span>
        </div>
      )}

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#48232F] bg-[#24151C]/95 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#FB7185] bg-[#24151C]" />
            <span className="font-mono text-xs text-[#A99AA0]">
              Process (P)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-xs border-2 border-[#38BDF8] bg-[#160E13]" />
            <span className="font-mono text-xs text-[#A99AA0]">
              Resource (R)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-6 bg-[#38BDF8]" />
            <span className="font-mono text-xs text-[#A99AA0]">
              Allocation (R → P)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-block w-6 border-t-2 border-dashed border-[#FB7185]" />
            <span className="font-mono text-xs text-[#A99AA0]">
              Request (P → R)
            </span>
          </div>

          {hasDetection && (
            <>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#FB7185] shadow-[0_0_8px_#E11D48]" />
                <span className="font-mono text-xs text-[#FB7185]">
                  Deadlocked
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#34D399]" />
                <span className="font-mono text-xs text-[#34D399]">
                  Completed
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Interactive React Flow Graph */}
      <ResourceAllocationGraph
        config={config}
        detectionResult={detectionResult}
      />
    </div>
  )
}
