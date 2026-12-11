import { useEffect, useState } from 'react'
import { ShieldCheck, Trash2 } from 'lucide-react'
import { detectDeadlock } from '../../utils/deadlockDetection'

export default function RecoveryPanel({ config, result, onRecovered }) {
  const [selected, setSelected] = useState(result.deadlockedProcesses[0] || '')

  useEffect(() => {
    setSelected(result.deadlockedProcesses[0] || '')
  }, [result.deadlockedProcesses])

  const terminate = () => {
    const index = Number(selected.replace('P', '')) - 1
    if (!Number.isInteger(index) || index < 0 || index >= config.allocation.length) return

    // Terminating a process releases every resource it currently holds.
    // Its outstanding request is cancelled as well.
    const nextConfig = {
      ...config,
      allocation: config.allocation.map((row, i) =>
        i === index ? row.map(() => 0) : [...row]
      ),
      request: config.request.map((row, i) =>
        i === index ? row.map(() => 0) : [...row]
      ),
      terminatedProcesses: [...new Set([...(config.terminatedProcesses || []), selected])],
    }
    const nextResult = detectDeadlock(nextConfig)
    const message = nextResult.isDeadlocked
      ? `${selected} terminated and its resources were released. Other deadlocked processes remain: ${nextResult.deadlockedProcesses.join(', ')}.`
      : `${selected} terminated and its resources were released. Deadlock resolved — all remaining processes can complete.`
    onRecovered(nextConfig, nextResult, message)
  }

  return (
    <section className="rounded-2xl border border-[#FB7185]/40 bg-[#24151C]/95 p-5">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-[#FB7185]" />
        <h3 className="font-display text-lg font-semibold text-[#FFF1F2]">Deadlock Recovery</h3>
      </div>
      <p className="mt-2 text-sm text-[#A99AA0]">
        Terminate one deadlocked process to release the resources it holds, then run detection again.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="text-sm text-[#FFF1F2]" htmlFor="recovery-process">Process</label>
        <select
          id="recovery-process"
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="min-w-24 rounded-lg border border-[#48232F] bg-[#160E13] px-3 py-2 text-sm text-[#FFF1F2] outline-none focus:border-[#FB7185]"
        >
          {result.deadlockedProcesses.map((process) => (
            <option key={process} value={process}>{process}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={terminate}
          className="inline-flex items-center gap-2 rounded-xl bg-[#E11D48] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FB7185]"
        >
          <Trash2 className="h-4 w-4" />
          Terminate Process
        </button>
      </div>
    </section>
  )
}
