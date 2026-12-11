import { ArrowRight, ListChecks, TerminalSquare } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import DetectionResultPanel from '../components/simulator/DetectionResultPanel'
import { PAGES } from '../constants/navigation'

export default function ExecutionStepsPage({ detectionResult, onNavigate }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Algorithm Execution"
        description="Inspect how the detection algorithm updates the Work vector, satisfies process requests, and flags any deadlocked processes."
      />

      {detectionResult && detectionResult.valid ? (
        <DetectionResultPanel result={detectionResult} />
      ) : (
        <>
          {/* Vector Summary Placeholder */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5">
              <span className="font-mono text-xs text-[#A99AA0] uppercase">
                Work Vector
              </span>
              <p className="mt-2 font-mono text-sm text-[#38BDF8]">
                [ -- , -- , -- ]
              </p>
            </div>
            <div className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5">
              <span className="font-mono text-xs text-[#A99AA0] uppercase">
                Finish State
              </span>
              <p className="mt-2 font-mono text-sm text-[#FBBF24]">
                Awaiting execution
              </p>
            </div>
            <div className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5">
              <span className="font-mono text-xs text-[#A99AA0] uppercase">
                Detection Verdict
              </span>
              <p className="mt-2 font-mono text-sm text-[#A99AA0]">
                No execution data yet
              </p>
            </div>
          </div>

          {/* Step-by-step Container Placeholder */}
          <section className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-6">
            <div className="mb-5 flex items-center justify-between border-b border-[#48232F] pb-3">
              <div className="flex items-center gap-2.5">
                <TerminalSquare className="h-5 w-5 text-[#FB7185]" />
                <h3 className="font-display text-lg font-semibold text-[#FFF1F2]">
                  Step-by-Step Execution Log
                </h3>
              </div>
              <span className="font-mono text-xs text-[#A99AA0]">0 Steps</span>
            </div>

            <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-dashed border-[#48232F] bg-[#160E13]/65 p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#48232F] bg-[#24151C] text-[#F59E0B]">
                <ListChecks className="h-6 w-6" />
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-[#FFF1F2]">
                Ready for Algorithm Results
              </h4>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A99AA0]">
                Configure a system on the Simulator page and click Detect
                Deadlock to inspect every intermediate step here.
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate(PAGES.SIMULATOR)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#E11D48]/45 bg-[#E11D48]/15 px-4 py-2 text-xs font-semibold text-[#FB7185] transition-colors hover:border-[#FB7185]/70 hover:bg-[#E11D48]/25"
                >
                  <span>Go to Simulator</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
