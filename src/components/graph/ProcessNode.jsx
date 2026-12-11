import { Handle, Position } from '@xyflow/react'

export default function ProcessNode({ data, selected }) {
  const { label, hasDetection, isDeadlocked, isCompleted, isTerminated } = data

  let ringClasses = 'border-[#FB7185]/80 bg-[#24151C] shadow-lg shadow-[#E11D48]/15'
  let badgeText = 'Process'
  let badgeClasses = 'border-[#48232F] bg-[#160E13] text-[#A99AA0]'

  if (hasDetection && isDeadlocked) {
    ringClasses =
      'border-[#FB7185] bg-gradient-to-b from-[#321C26] to-[#24151C] shadow-[0_0_26px_rgba(225,29,72,0.55)]'
    badgeText = 'Deadlocked'
    badgeClasses = 'border-[#FB7185]/60 bg-[#E11D48]/25 text-[#FFF1F2]'
  } else if (hasDetection && isTerminated) {
    ringClasses = 'border-[#F59E0B]/75 bg-[#160E13] shadow-[0_0_16px_rgba(245,158,11,0.18)]'
    badgeText = 'Terminated'
    badgeClasses = 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#F59E0B]'
  } else if (hasDetection && isCompleted) {
    ringClasses =
      'border-[#34D399]/75 bg-[#160E13] shadow-[0_0_16px_rgba(52,211,153,0.18)]'
    badgeText = 'Completed'
    badgeClasses = 'border-[#34D399]/40 bg-[#34D399]/15 text-[#34D399]'
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Pulse halo for deadlocked processes */}
      {hasDetection && isDeadlocked && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 animate-pulse rounded-full border border-[#FB7185]/45 bg-[#E11D48]/10"
        />
      )}

      {/* Circular Process Node */}
      <div
        className={`relative flex h-20 w-20 cursor-grab flex-col items-center justify-center rounded-full border-2 transition-all duration-200 active:cursor-grabbing ${ringClasses} ${
          selected ? 'ring-2 ring-[#FFF1F2]/80 ring-offset-2 ring-offset-[#100A0D]' : ''
        }`}
      >
        {/* Allocation arrives on left-top port; Request leaves from right-top port */}
        <Handle
          id="alloc-in"
          type="target"
          position={Position.Top}
          style={{ left: '32%' }}
          className="!h-2.5 !w-2.5 !border !border-[#100A0D] !bg-[#38BDF8]"
        />
        <Handle
          id="req-out"
          type="source"
          position={Position.Top}
          style={{ left: '68%' }}
          className="!h-2.5 !w-2.5 !border !border-[#100A0D] !bg-[#FB7185]"
        />

        <span className="font-mono text-base font-bold tracking-tight text-[#FFF1F2]">
          {label}
        </span>
        <span className="font-mono text-[10px] text-[#A99AA0]">
          {data.allocations.length}H / {data.requests.length}R
        </span>
      </div>

      {/* Status Label Pill */}
      <span
        className={`mt-2 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide ${badgeClasses}`}
      >
        {badgeText}
      </span>
    </div>
  )
}
