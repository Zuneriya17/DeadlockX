import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  SkipForward,
} from 'lucide-react'
import { getProcessLabel } from '../../utils/simulatorConfig'

function formatVector(vec) {
  return `[ ${vec.join(', ')} ]`
}

function FinishArrayBadges({ finish, resourceNotice, terminatedProcesses = [] }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {finish.map((val, idx) => {
          const pLabel = getProcessLabel(idx)
          const isTerminated = terminatedProcesses.includes(pLabel)
          return (
            <span
              key={pLabel}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${
                isTerminated
                  ? 'border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]'
                  : val
                  ? 'border-[#34D399]/35 bg-[#34D399]/10 text-[#34D399]'
                  : 'border-[#FB7185]/45 bg-[#FB7185]/15 text-[#FB7185]'
              }`}
            >
              <span>{pLabel}:</span>
              <span className="font-semibold">{isTerminated ? 'terminated' : val ? 'true' : 'false'}</span>
            </span>
          )
        })}
      </div>
      {resourceNotice && (
        <p className="text-xs text-[#A99AA0]">{resourceNotice}</p>
      )}
    </div>
  )
}

export default function DetectionResultPanel({ result }) {
  if (!result || !result.valid) return null

  const {
    resourceLabels,
    initialAvailable,
    initialWork,
    initialFinish,
    initiallyFinishedProcesses,
    terminatedProcesses = [],
    steps,
    executionSequence,
    finalWork,
    finalFinish,
    deadlockedProcesses,
    deadlockedDetails,
    isDeadlocked,
  } = result

  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    setActiveStep(0)
    setIsPlaying(false)
  }, [result])

  useEffect(() => {
    if (!isPlaying || steps.length === 0) return undefined
    const timer = window.setInterval(() => {
      setActiveStep((current) => {
        if (current >= steps.length - 1) {
          window.clearInterval(timer)
          setIsPlaying(false)
          return current
        }
        return current + 1
      })
    }, 1400)
    return () => window.clearInterval(timer)
  }, [isPlaying, steps.length])

  const goToStep = (next) => {
    setActiveStep(Math.max(0, Math.min(steps.length - 1, next)))
  }

  return (
    <section
      aria-label="Deadlock Detection Results"
      className="space-y-6 rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5 shadow-xl shadow-black/40 sm:p-6"
    >
      {/* Overall System Status Banner */}
      <div
        className={`rounded-2xl border p-5 ${
          isDeadlocked
            ? 'border-[#E11D48]/60 bg-gradient-to-r from-[#E11D48]/20 via-[#321C26] to-[#24151C]'
            : 'border-[#34D399]/45 bg-gradient-to-r from-[#34D399]/15 via-[#160E13] to-[#24151C]'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-[#160E13] ${
                isDeadlocked
                  ? 'border-[#FB7185]/50 text-[#FB7185]'
                  : 'border-[#34D399]/45 text-[#34D399]'
              }`}
            >
              {isDeadlocked ? (
                <ShieldAlert className="h-6 w-6" />
              ) : (
                <ShieldCheck className="h-6 w-6" />
              )}
            </div>

            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#A99AA0] uppercase">
                Overall System Status
              </p>
              <h3
                className={`mt-0.5 font-display text-xl font-bold sm:text-2xl ${
                  isDeadlocked ? 'text-[#FB7185]' : 'text-[#34D399]'
                }`}
              >
                {isDeadlocked
                  ? 'Deadlock Detected'
                  : 'System is NOT in a Deadlock State'}
              </h3>
              <p className="mt-1 text-sm text-[#A99AA0]">
                {isDeadlocked
                  ? `${deadlockedProcesses.length} process${
                      deadlockedProcesses.length === 1 ? '' : 'es'
                    } could not satisfy outstanding requests and remain deadlocked.`
                  : 'All processes satisfied their outstanding resource requests and completed execution.'}
              </p>
            </div>
          </div>

          {isDeadlocked && (
            <div className="flex flex-col items-start gap-1.5 sm:items-end">
              <span className="font-mono text-[11px] font-medium text-[#FB7185] uppercase">
                Deadlocked Processes
              </span>
              <div className="flex flex-wrap gap-2">
                {deadlockedProcesses.map((proc) => (
                  <span
                    key={proc}
                    className="rounded-lg border border-[#FB7185]/60 bg-[#E11D48]/20 px-3 py-1 font-mono text-xs font-bold text-[#FFF1F2]"
                  >
                    {proc}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Initial State Snapshot */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4">
          <span className="font-mono text-xs text-[#A99AA0] uppercase">
            Initial Available Vector
          </span>
          <p className="mt-2 font-mono text-base font-bold text-[#38BDF8]">
            {formatVector(initialAvailable)}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#A99AA0]">
            ({resourceLabels.join(', ')})
          </p>
        </div>

        <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4">
          <span className="font-mono text-xs text-[#A99AA0] uppercase">
            Initial Work Vector
          </span>
          <p className="mt-2 font-mono text-base font-bold text-[#F59E0B]">
            {formatVector(initialWork)}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#A99AA0]">
            Initialized to Work = Available
          </p>
        </div>

        <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4">
          <span className="mb-2 block font-mono text-xs text-[#A99AA0] uppercase">
            Initial Finish Array
          </span>
          <FinishArrayBadges
            finish={initialFinish}
            terminatedProcesses={terminatedProcesses}
            resourceNotice={
              terminatedProcesses.length > 0
                ? `Terminated processes are excluded from further detection: ${terminatedProcesses.join(', ')}`
                : initiallyFinishedProcesses.length > 0
                ? `Zero-allocation processes started as true: ${initiallyFinishedProcesses.join(', ')}`
                : 'All processes hold resources and start as false.'
            }
          />
        </div>
      </div>

      {/* Step-by-Step Execution */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#48232F] pb-3">
          <div className="flex items-center gap-2.5">
            <ListChecks className="h-5 w-5 text-[#FB7185]" />
            <h4 className="font-display text-lg font-semibold text-[#FFF1F2]">
              Step-by-Step Detection Trace
            </h4>
          </div>

          {executionSequence.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[#A99AA0]">
              <span>Completed in trace:</span>
              {executionSequence.map((proc, idx) => (
                <span key={`${proc}-${idx}`} className="inline-flex items-center gap-1.5">
                  <span className="rounded-md border border-[#34D399]/35 bg-[#34D399]/10 px-2 py-0.5 font-semibold text-[#34D399]">
                    {proc}
                  </span>
                  {idx < executionSequence.length - 1 && (
                    <ArrowRight className="h-3 w-3 text-[#A99AA0]" />
                  )}
                </span>
              ))}
            </div>
          )}
        </div>

        {steps.length > 0 && (
          <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wide text-[#A99AA0]">Execution progress</p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#FFF1F2]">Step {activeStep + 1} of {steps.length}</p>
                <div className="mt-2 h-1.5 w-48 max-w-full overflow-hidden rounded-full bg-[#321C26]">
                  <div className="h-full rounded-full bg-[#E11D48] transition-all duration-300" style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => { setIsPlaying(false); goToStep(activeStep - 1) }} disabled={activeStep === 0} className="inline-flex items-center gap-1 rounded-lg border border-[#48232F] px-3 py-2 text-xs font-semibold text-[#FFF1F2] hover:border-[#FB7185] disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft className="h-4 w-4" /> Previous</button>
                {isPlaying ? (
                  <button type="button" onClick={() => setIsPlaying(false)} className="inline-flex items-center gap-1 rounded-lg border border-[#FB7185]/50 bg-[#E11D48]/15 px-3 py-2 text-xs font-semibold text-[#FB7185]"><Pause className="h-4 w-4" /> Pause</button>
                ) : (
                  <button type="button" onClick={() => { if (activeStep === steps.length - 1) setActiveStep(0); setIsPlaying(true) }} className="inline-flex items-center gap-1 rounded-lg border border-[#34D399]/40 bg-[#34D399]/10 px-3 py-2 text-xs font-semibold text-[#34D399]"><Play className="h-4 w-4" /> Auto Play</button>
                )}
                <button type="button" onClick={() => { setIsPlaying(false); goToStep(activeStep + 1) }} disabled={activeStep === steps.length - 1} className="inline-flex items-center gap-1 rounded-lg border border-[#48232F] px-3 py-2 text-xs font-semibold text-[#FFF1F2] hover:border-[#FB7185] disabled:cursor-not-allowed disabled:opacity-40">Next <ChevronRight className="h-4 w-4" /></button>
                <button type="button" onClick={() => { setIsPlaying(false); setActiveStep(0) }} className="inline-flex items-center gap-1 rounded-lg border border-[#48232F] px-3 py-2 text-xs font-semibold text-[#A99AA0] hover:text-[#FFF1F2]"><RotateCcw className="h-4 w-4" /> Restart</button>
                <button type="button" onClick={() => { setIsPlaying(false); setActiveStep(steps.length - 1) }} className="inline-flex items-center gap-1 rounded-lg border border-[#48232F] px-3 py-2 text-xs font-semibold text-[#A99AA0] hover:text-[#FFF1F2]">Final <SkipForward className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        )}

        {steps.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#48232F] bg-[#160E13]/75 p-5 text-sm text-[#A99AA0]">
            {isDeadlocked
              ? 'No process with Finish[i] = false had Request[i] <= Work in the initial state. The algorithm terminated immediately.'
              : 'All processes held zero allocated resources (Finish[i] = true initially), so no iterations were needed.'}
          </div>
        ) : (
          <div className="space-y-3.5">
            {steps.slice(activeStep, activeStep + 1).map((step) => (
              <article
                key={step.stepNumber}
                className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4 transition-colors hover:border-[#E11D48]/45 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#48232F]/70 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg border border-[#E11D48]/40 bg-[#E11D48]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#FB7185]">
                      Step {step.stepNumber}
                    </span>
                    <span className="font-display text-base font-semibold text-[#FFF1F2]">
                      Selected Process{' '}
                      <span className="font-mono text-[#34D399]">
                        {step.processLabel}
                      </span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#34D399]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Request[{step.processLabel}] ≤ Work
                  </span>
                </div>

                {/* Comparison + Release + Updated Work */}
                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  {/* Element-wise Request <= Work Comparison */}
                  <div className="rounded-lg border border-[#48232F]/80 bg-[#24151C]/75 p-3.5">
                    <p className="mb-2 font-mono text-[11px] font-semibold text-[#A99AA0] uppercase">
                      Request vs Work Check
                    </p>
                    <div className="space-y-1.5 font-mono text-xs">
                      {step.comparisons.map((cmp) => (
                        <div
                          key={cmp.resource}
                          className="flex items-center justify-between"
                        >
                          <span className="text-[#38BDF8]">{cmp.resource}</span>
                          <span className="text-[#FFF1F2]">
                            {cmp.request} ≤ {cmp.work}
                          </span>
                          <span className="text-[#34D399]">OK</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Released Allocation */}
                  <div className="rounded-lg border border-[#48232F]/80 bg-[#24151C]/75 p-3.5">
                    <p className="mb-2 font-mono text-[11px] font-semibold text-[#A99AA0] uppercase">
                      Resources Released (+ Allocation)
                    </p>
                    <p className="font-mono text-sm font-semibold text-[#38BDF8]">
                      + {formatVector(step.releasedAllocation)}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#A99AA0]">
                      {formatVector(step.workBefore)} +{' '}
                      {formatVector(step.releasedAllocation)}
                    </p>
                  </div>

                  {/* Updated Work & Finish */}
                  <div className="rounded-lg border border-[#48232F]/80 bg-[#24151C]/75 p-3.5">
                    <p className="mb-2 font-mono text-[11px] font-semibold text-[#A99AA0] uppercase">
                      Updated Work Vector
                    </p>
                    <p className="font-mono text-base font-bold text-[#34D399]">
                      {formatVector(step.workAfter)}
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#A99AA0]">
                      Finish[{step.processLabel}] = true
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Blocked / Unfinished Processes Breakdown if Deadlocked */}
        {isDeadlocked && deadlockedDetails.length > 0 && (
          <div className="rounded-xl border border-[#FB7185]/45 bg-[#321C26]/70 p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-[#FB7185]" />
              <h5 className="font-display text-sm font-semibold text-[#FFF1F2]">
                Unfinished Processes at Termination (Work ={' '}
                <span className="font-mono text-[#F59E0B]">
                  {formatVector(finalWork)}
                </span>
                )
              </h5>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {deadlockedDetails.map((proc) => (
                <div
                  key={proc.processLabel}
                  className="rounded-lg border border-[#48232F] bg-[#160E13]/85 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-[#FB7185]">
                      {proc.processLabel}
                    </span>
                    <span className="font-mono text-[11px] text-[#A99AA0]">
                      Holds {formatVector(proc.allocationVector)}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-xs">
                    {proc.comparisons.map((cmp) => (
                      <span
                        key={cmp.resource}
                        className={`rounded-md border px-2 py-0.5 ${
                          cmp.satisfied
                            ? 'border-[#48232F] bg-[#24151C] text-[#A99AA0]'
                            : 'border-[#FB7185]/50 bg-[#FB7185]/15 text-[#FB7185]'
                        }`}
                      >
                        {cmp.resource}: {cmp.request} {cmp.satisfied ? '≤' : '>'}{' '}
                        {cmp.work}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Final Finish Array & Final Deadlocked Summary */}
      <div className="grid gap-4 border-t border-[#48232F] pt-5 lg:grid-cols-2">
        <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4">
          <span className="mb-2.5 block font-mono text-xs text-[#A99AA0] uppercase">
            Final Finish Array
          </span>
          <FinishArrayBadges finish={finalFinish} terminatedProcesses={terminatedProcesses} />
        </div>

        <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-4">
          <span className="mb-2 block font-mono text-xs text-[#A99AA0] uppercase">
            Final Summary
          </span>
          <div className="space-y-1.5 font-mono text-xs">
            <p className="text-[#A99AA0]">
              Final Work:{' '}
              <span className="font-semibold text-[#38BDF8]">
                {formatVector(finalWork)}
              </span>
            </p>
            <p className="text-[#A99AA0]">
              Deadlocked Processes:{' '}
              <span
                className={`font-semibold ${
                  isDeadlocked ? 'text-[#FB7185]' : 'text-[#34D399]'
                }`}
              >
                {isDeadlocked ? deadlockedProcesses.join(', ') : 'None'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
