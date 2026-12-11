import { CheckCircle2, AlertTriangle, Layers } from 'lucide-react'
import { getResourceLabel } from '../../utils/simulatorConfig'

export default function AvailableVectorBar({
  totalResources,
  allocated,
  available,
  isValid,
}) {
  return (
    <section
      aria-label="Available Resources Vector"
      className={`rounded-2xl border p-5 shadow-lg shadow-black/30 transition-colors sm:p-6 ${
        isValid
          ? 'border-[#48232F] bg-[#24151C]/95'
          : 'border-[#FB7185]/60 bg-[#321C26]/90'
      }`}
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-start gap-3">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#48232F] bg-[#160E13] ${
              isValid ? 'text-[#F59E0B]' : 'text-[#FB7185]'
            }`}
          >
            <Layers className="h-5 w-5" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-display text-lg font-semibold text-[#FFF1F2]">
                Available Vector
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                  isValid
                    ? 'border-[#34D399]/35 bg-[#34D399]/10 text-[#34D399]'
                    : 'border-[#FB7185]/40 bg-[#FB7185]/15 text-[#FB7185]'
                }`}
              >
                {isValid ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Valid Configuration
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Invalid Configuration
                  </>
                )}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-[#A99AA0]">
              Available = Total Resources − Allocated Resources
            </p>
          </div>
        </div>

        {/* Resource Availability Chips */}
        <div className="flex flex-wrap items-center gap-2.5">
          {available.map((avail, idx) => {
            const label = getResourceLabel(idx)
            const total = totalResources[idx]
            const alloc = allocated[idx]
            const negative = !Number.isFinite(avail) || avail < 0

            return (
              <div
                key={label}
                className={`flex flex-col items-center rounded-xl border px-4 py-2.5 ${
                  negative
                    ? 'border-[#FB7185]/70 bg-[#160E13]'
                    : 'border-[#48232F] bg-[#160E13]/90'
                }`}
              >
                <span className="font-mono text-[11px] font-medium text-[#38BDF8]">
                  {label}
                </span>
                <span
                  className={`mt-0.5 font-mono text-lg font-bold ${
                    negative ? 'text-[#FB7185]' : 'text-[#34D399]'
                  }`}
                >
                  {Number.isFinite(avail) ? avail : '--'}
                </span>
                <span className="font-mono text-[10px] text-[#A99AA0]">
                  {total === '' ? 0 : total} − {alloc}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
