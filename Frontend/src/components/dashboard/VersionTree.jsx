import GlassCard from '../ui/GlassCard.jsx'

export default function VersionTree({ history, currentTask }) {
  const chain = history
    .filter((item) => item.task === currentTask)
    .slice()
    .reverse()

  return (
    <GlassCard className="p-5">
      <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-dim)]">Version lineage</p>
      <h2 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">Run evolution</h2>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {chain.length === 0 ? (
          <p className="text-sm text-[var(--text-secondary)]">Run a task to generate a version chain.</p>
        ) : (
          chain.map((item, index) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-sm font-semibold text-[var(--text-primary)]">{item.version}</p>
                <p className="text-xs text-[var(--text-dim)]">{item.status}</p>
              </div>
              {index < chain.length - 1 ? (
                <span className="text-[var(--text-dim)]">→</span>
              ) : null}
            </div>
          ))
        )}
      </div>
    </GlassCard>
  )
}
