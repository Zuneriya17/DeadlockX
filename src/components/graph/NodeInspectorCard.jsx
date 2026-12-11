import { Cpu, Database, MousePointerClick, X } from 'lucide-react'

export default function NodeInspectorCard({ selectedNode, onClear }) {
  if (!selectedNode) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-[#48232F] bg-[#24151C]/90 px-5 py-4 text-sm text-[#A99AA0]">
        <MousePointerClick className="h-4 w-4 shrink-0 text-[#FB7185]" />
        <span>
          Click any process or resource node in the graph to inspect its
          allocations, requests, and status.
        </span>
      </div>
    )
  }

  const { data } = selectedNode
  const isProcess = data.kind === 'process'

  return (
    <section
      aria-label="Selected Node Details"
      className="rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-5 shadow-lg shadow-black/30"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#48232F] pb-3.5">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border border-[#48232F] bg-[#160E13] ${
              isProcess ? 'text-[#FB7185]' : 'text-[#38BDF8]'
            }`}
          >
            {isProcess ? (
              <Cpu className="h-5 w-5" />
            ) : (
              <Database className="h-5 w-5" />
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-[#FFF1F2]">
                {isProcess ? `Process ${data.label}` : `Resource ${data.label}`}
              </h3>

              {isProcess && data.hasDetection && (
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                    data.isDeadlocked
                      ? 'border-[#FB7185]/60 bg-[#E11D48]/20 text-[#FB7185]'
                      : 'border-[#34D399]/40 bg-[#34D399]/10 text-[#34D399]'
                  }`}
                >
                  {data.isDeadlocked ? 'Deadlocked' : 'Completed'}
                </span>
              )}
            </div>
            <p className="font-mono text-xs text-[#A99AA0]">
              {isProcess
                ? 'Circular process node'
                : `${data.totalInstances} total instance${
                    data.totalInstances === 1 ? '' : 's'
                  } • ${
                    Number.isFinite(data.availableInstances)
                      ? Math.max(0, data.availableInstances)
                      : '--'
                  } available`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClear}
          aria-label="Close node details"
          className="rounded-lg border border-[#48232F] bg-[#160E13] p-1.5 text-[#A99AA0] transition-colors hover:border-[#FB7185]/50 hover:text-[#FFF1F2]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {isProcess ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-3.5">
            <span className="font-mono text-[11px] font-semibold text-[#38BDF8] uppercase">
              Allocated Resources (Incoming R → P)
            </span>
            {data.allocations.length === 0 ? (
              <p className="mt-2 font-mono text-xs text-[#A99AA0]">
                No allocated resources
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {data.allocations.map((item) => (
                  <span
                    key={item.resource}
                    className="rounded-md border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-xs text-[#38BDF8]"
                  >
                    {item.resource}: {item.count}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-3.5">
            <span className="font-mono text-[11px] font-semibold text-[#FB7185] uppercase">
              Outstanding Requests (Outgoing P → R)
            </span>
            {data.requests.length === 0 ? (
              <p className="mt-2 font-mono text-xs text-[#A99AA0]">
                No pending requests
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {data.requests.map((item) => (
                  <span
                    key={item.resource}
                    className="rounded-md border border-[#FB7185]/35 bg-[#FB7185]/10 px-2.5 py-1 font-mono text-xs text-[#FB7185]"
                  >
                    {item.resource}: {item.count}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-3.5">
            <span className="font-mono text-[11px] font-semibold text-[#38BDF8] uppercase">
              Instances Summary
            </span>
            <div className="mt-2 space-y-1 font-mono text-xs text-[#A99AA0]">
              <p>
                Total:{' '}
                <strong className="text-[#FFF1F2]">
                  {data.totalInstances}
                </strong>
              </p>
              <p>
                Allocated:{' '}
                <strong className="text-[#38BDF8]">
                  {data.allocatedInstances}
                </strong>
              </p>
              <p>
                Available:{' '}
                <strong className="text-[#34D399]">
                  {Number.isFinite(data.availableInstances)
                    ? Math.max(0, data.availableInstances)
                    : '--'}
                </strong>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-3.5">
            <span className="font-mono text-[11px] font-semibold text-[#38BDF8] uppercase">
              Held By Processes
            </span>
            {data.holders.length === 0 ? (
              <p className="mt-2 font-mono text-xs text-[#A99AA0]">
                None currently allocated
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {data.holders.map((h) => (
                  <span
                    key={h.process}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                      h.isDeadlocked
                        ? 'border-[#FB7185]/60 bg-[#E11D48]/20 text-[#FB7185]'
                        : 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]'
                    }`}
                  >
                    {h.process}: {h.count}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#48232F] bg-[#160E13]/85 p-3.5">
            <span className="font-mono text-[11px] font-semibold text-[#FB7185] uppercase">
              Requested By Processes
            </span>
            {data.requesters.length === 0 ? (
              <p className="mt-2 font-mono text-xs text-[#A99AA0]">
                No pending requests
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {data.requesters.map((r) => (
                  <span
                    key={r.process}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                      r.isDeadlocked
                        ? 'border-[#FB7185]/60 bg-[#E11D48]/20 text-[#FB7185]'
                        : 'border-[#FB7185]/35 bg-[#FB7185]/10 text-[#FB7185]'
                    }`}
                  >
                    {r.process}: {r.count}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
