import { Plus, Trash2 } from 'lucide-react'
import { getProcessLabel, getResourceLabel } from '../../utils/simulatorConfig'

export default function MatrixTable({
  title,
  subtitle,
  badge,
  accentColor,
  matrix,
  resourceCount,
  cellErrors,
  resourceOverallocated = {},
  columnTotals = null,
  totalResources = null,
  onCellChange,
  onAddProcess,
  onRemoveProcess,
}) {
  const canRemoveProcess = matrix.length > 1

  return (
    <section className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5 shadow-lg shadow-black/30 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#48232F] pb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-semibold text-[#FFF1F2]">
              {title}
            </h3>
            {badge && (
              <span
                className="rounded-md border border-[#48232F] bg-[#160E13] px-2 py-0.5 font-mono text-[11px] font-medium"
                style={{ color: accentColor }}
              >
                {badge}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-[#A99AA0]">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onAddProcess}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E11D48]/40 bg-[#E11D48]/15 px-3 py-1.5 text-xs font-semibold text-[#FB7185] transition-colors hover:border-[#FB7185]/70 hover:bg-[#E11D48]/25"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Process</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#48232F] bg-[#160E13]/85">
        <table className="w-full min-w-[340px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#48232F] bg-[#160E13]">
              <th className="px-4 py-3 font-mono text-xs font-semibold text-[#A99AA0]">
                Process
              </th>
              {Array.from({ length: resourceCount }, (_, colIdx) => {
                const rLabel = getResourceLabel(colIdx)
                const isOver = Boolean(resourceOverallocated[colIdx])
                return (
                  <th
                    key={rLabel}
                    className={`px-3 py-3 text-center font-mono text-xs font-semibold ${
                      isOver ? 'text-[#FB7185]' : 'text-[#38BDF8]'
                    }`}
                  >
                    {rLabel}
                  </th>
                )
              })}
              <th className="w-12 px-3 py-3 text-right font-mono text-xs font-medium text-[#A99AA0]">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#48232F]/60">
            {matrix.map((row, rowIdx) => {
              const pLabel = getProcessLabel(rowIdx)
              return (
                <tr
                  key={pLabel}
                  className="transition-colors hover:bg-[#24151C]/50"
                >
                  <td className="px-4 py-2.5">
                    <span className="inline-flex items-center justify-center rounded-md border border-[#48232F] bg-[#24151C] px-2.5 py-1 font-mono text-xs font-semibold text-[#FFF1F2]">
                      {pLabel}
                    </span>
                  </td>

                  {row.map((cellVal, colIdx) => {
                    const rLabel = getResourceLabel(colIdx)
                    const hasCellError =
                      Boolean(cellErrors[`${rowIdx}-${colIdx}`]) ||
                      Boolean(resourceOverallocated[colIdx])

                    return (
                      <td key={`${pLabel}-${rLabel}`} className="px-2 py-2.5 text-center">
                        <input
                          type="number"
                          step={1}
                          aria-label={`${title} ${pLabel} ${rLabel}`}
                          value={cellVal}
                          onChange={(e) =>
                            onCellChange(rowIdx, colIdx, e.target.value)
                          }
                          className={`w-16 rounded-lg border bg-[#24151C] px-2 py-1.5 text-center font-mono text-sm font-medium text-[#FFF1F2] transition-colors focus:outline-none sm:w-18 ${
                            hasCellError
                              ? 'border-[#FB7185] bg-[#321C26] focus:ring-2 focus:ring-[#FB7185]/40'
                              : 'border-[#48232F] focus:border-[#E11D48] focus:ring-2 focus:ring-[#E11D48]/25'
                          }`}
                        />
                      </td>
                    )
                  })}

                  <td className="px-3 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onRemoveProcess(rowIdx)}
                      disabled={!canRemoveProcess}
                      aria-label={`Remove process ${pLabel}`}
                      title={
                        canRemoveProcess
                          ? `Remove ${pLabel}`
                          : 'At least one process is required'
                      }
                      className="rounded-lg p-1.5 text-[#A99AA0] transition-colors hover:bg-[#321C26] hover:text-[#FB7185] disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>

          {columnTotals && totalResources && (
            <tfoot>
              <tr className="border-t border-[#48232F] bg-[#160E13]">
                <td className="px-4 py-2.5 font-mono text-xs font-semibold text-[#A99AA0]">
                  Sum / Total
                </td>
                {columnTotals.map((sum, colIdx) => {
                  const total = Number(totalResources[colIdx]) || 0
                  const isOver = Boolean(resourceOverallocated[colIdx])
                  return (
                    <td
                      key={`sum-${colIdx}`}
                      className={`px-3 py-2.5 text-center font-mono text-xs font-semibold ${
                        isOver ? 'text-[#FB7185]' : 'text-[#A99AA0]'
                      }`}
                    >
                      {sum} / {total}
                    </td>
                  )
                })}
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </section>
  )
}
