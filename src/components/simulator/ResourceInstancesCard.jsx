import { Database } from 'lucide-react'
import { getResourceLabel } from '../../utils/simulatorConfig'

export default function ResourceInstancesCard({
  totalResources,
  allocated,
  available,
  totalErrors,
  resourceOverallocated,
  onTotalChange,
}) {
  return (
    <section className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5 shadow-lg shadow-black/30 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#48232F] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#48232F] bg-[#160E13] text-[#38BDF8]">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-[#FFF1F2]">
              Resource Types &amp; Total Instances
            </h3>
          </div>
        </div>


      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {totalResources.map((totalVal, colIdx) => {
          const label = getResourceLabel(colIdx)
          const hasError =
            Boolean(totalErrors[colIdx]) || Boolean(resourceOverallocated[colIdx])
          const avail = available[colIdx]
          const alloc = allocated[colIdx]

          return (
            <div
              key={label}
              className={`rounded-xl border p-4 transition-colors ${
                hasError
                  ? 'border-[#FB7185]/70 bg-[#321C26]'
                  : 'border-[#48232F] bg-[#160E13]/85 hover:border-[#48232F]/90'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#38BDF8]">
                  {label}
                </span>


              </div>

              <div className="mt-3">
                <label
                  htmlFor={`total-resource-${colIdx}`}
                  className="block font-mono text-[11px] text-[#A99AA0]"
                >
                  Total Instances
                </label>
                <input
                  id={`total-resource-${colIdx}`}
                  type="number"
                  step={1}
                  value={totalVal}
                  onChange={(e) => onTotalChange(colIdx, e.target.value)}
                  className={`mt-1.5 w-full rounded-lg border bg-[#24151C] px-3 py-2 font-mono text-sm font-semibold text-[#FFF1F2] transition-colors focus:outline-none ${
                    hasError
                      ? 'border-[#FB7185] focus:ring-2 focus:ring-[#FB7185]/40'
                      : 'border-[#48232F] focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25'
                  }`}
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#48232F]/70 pt-2.5 font-mono text-xs">
                <span className="text-[#A99AA0]">
                  Alloc:{' '}
                  <strong className="text-[#FFF1F2]">{alloc}</strong>
                </span>
                <span
                  className={
                    hasError || avail < 0
                      ? 'font-semibold text-[#FB7185]'
                      : 'font-semibold text-[#34D399]'
                  }
                >
                  Avail: {Number.isFinite(avail) ? avail : '--'}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
