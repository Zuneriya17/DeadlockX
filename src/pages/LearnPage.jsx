import { BookOpen, GitBranch, Layers, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'

const TOPICS = [
  {
    title: 'System Resource Model',
    accent: '#38BDF8',
    icon: Layers,
    summary:
      'How operating systems represent processes, resource types, multiple instances, Allocation matrices, and Request matrices.',
  },
  {
    title: 'Resource Allocation Graphs',
    accent: '#FB7185',
    icon: GitBranch,
    summary:
      'Understanding directed edges from resources to processes (assignments) and processes to resources (requests), and when cycles imply deadlock.',
  },
  {
    title: 'Deadlock Detection Algorithm',
    accent: '#F59E0B',
    icon: BookOpen,
    summary:
      'Tracing the Work and Finish vectors step by step to determine which processes can complete and which remain deadlocked.',
  },
  {
    title: 'Recovery & Resolution',
    accent: '#34D399',
    icon: ShieldCheck,
    summary:
      'Comparing process termination, resource preemption, and prevention strategies once a deadlock state is identified.',
  },
]

export default function LearnPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Understand Deadlocks"
        description="Structured operating systems study modules covering system modeling, graph interpretation, detection algorithms, and recovery methods."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {TOPICS.map((topic) => {
          const Icon = topic.icon
          return (
            <article
              key={topic.title}
              className="flex flex-col justify-between rounded-2xl border border-[#48232F] bg-[#24151C]/95 p-6 transition-colors hover:border-[#E11D48]/50 hover:bg-[#321C26]/70"
            >
              <div>
                <div
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#48232F] bg-[#160E13]"
                  style={{ color: topic.accent }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="font-display text-xl font-semibold text-[#FFF1F2]">
                  {topic.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A99AA0]">
                  {topic.summary}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-dashed border-[#48232F] bg-[#160E13]/60 px-4 py-3 font-mono text-xs text-[#A99AA0]/85">
                Detailed walkthrough content & worked examples will be added in
                this module.
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
