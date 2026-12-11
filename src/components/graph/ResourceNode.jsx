import { Handle, Position } from '@xyflow/react'

const MAX_DOTS = 12

export default function ResourceNode({ data, selected }) {
  const {
    label,
    totalInstances,
    allocatedInstances,
    availableInstances,
    hasDetection,
    hasDeadlockedLink,
  } = data

  const safeTotal = Math.max(0, totalInstances)
  const clampedAllocated = Math.min(safeTotal, Math.max(0, allocatedInstances))
  const visibleCount = Math.min(safeTotal, MAX_DOTS)
  const overflow = safeTotal - visibleCount

  const instances = Array.from({ length: visibleCount }, (_, idx) => ({
    id: idx,
    isAllocated: idx < clampedAllocated,
  }))

  return (
    <div className="relative flex flex-col items-center">
      {/* Square Resource Node */}
      <div
        className={`relative flex min-h-24 w-28 cursor-grab flex-col items-center justify-between rounded-xl border-2 bg-[#160E13] px-3 py-2.5 transition-all duration-200 active:cursor-grabbing ${
          hasDetection && hasDeadlockedLink
            ? 'border-[#38BDF8] shadow-[0_0_22px_rgba(251,113,133,0.35)] ring-1 ring-[#FB7185]/45'
            : 'border-[#38BDF8]/85 shadow-lg shadow-[#38BDF8]/10'
        } ${
          selected ? 'ring-2 ring-[#FFF1F2]/80 ring-offset-2 ring-offset-[#100A0D]' : ''
        }`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="font-mono text-sm font-bold text-[#38BDF8]">
            {label}
          </span>
          <span className="rounded bg-[#24151C] px-1.5 py-0.5 font-mono text-[10px] text-[#A99AA0]">
            ×{safeTotal}
          </span>
        </div>

        {/* Individual Instance Dots */}
        <div className="my-1.5 flex max-w-22 flex-wrap items-center justify-center gap-1.5">
          {safeTotal === 0 ? (
            <span className="font-mono text-[10px] text-[#A99AA0]">0 inst</span>
          ) : (
            <>
              {instances.map((inst) => (
                <span
                  key={inst.id}
                  title={inst.isAllocated ? 'Allocated instance' : 'Available instance'}
                  className={`h-2.5 w-2.5 rounded-xs transition-colors ${
                    inst.isAllocated
                      ? 'bg-[#38BDF8] shadow-[0_0_6px_rgba(56,189,248,0.65)]'
                      : 'border border-[#38BDF8]/75 bg-[#100A0D]'
                  }`}
                />
              ))}
              {overflow > 0 && (
                <span className="font-mono text-[10px] font-semibold text-[#38BDF8]">
                  +{overflow}
                </span>
              )}
            </>
          )}
        </div>

        <span className="font-mono text-[10px] text-[#A99AA0]">
          {Number.isFinite(availableInstances)
            ? `${Math.max(0, availableInstances)}/${safeTotal} free`
            : '-- free'}
        </span>

        {/* Allocation leaves from left-bottom port; Request arrives on right-bottom port */}
        <Handle
          id="alloc-out"
          type="source"
          position={Position.Bottom}
          style={{ left: '32%' }}
          className="!h-2.5 !w-2.5 !border !border-[#100A0D] !bg-[#38BDF8]"
        />
        <Handle
          id="req-in"
          type="target"
          position={Position.Bottom}
          style={{ left: '68%' }}
          className="!h-2.5 !w-2.5 !border !border-[#100A0D] !bg-[#FB7185]"
        />
      </div>
    </div>
  )
}
