import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard.jsx'
import StatusBadge from '../ui/StatusBadge.jsx'

export default function TaskHistory({ history, activeRunId, onOpen, historyRef }) {
  return (
    <GlassCard className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-dim)]">Task history</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">Versioned runs</h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">{history.length} archived</p>
      </div>

      <div ref={historyRef} className="space-y-3">
        {history.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onOpen(item.id)}
            className={`w-full rounded-[24px] border p-4 text-left transition ${
              activeRunId === item.id
                ? 'border-[rgba(99,102,241,0.45)] bg-[rgba(99,102,241,0.12)]'
                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-[rgba(255,255,255,0.08)]'
            }`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.26em] text-[var(--text-dim)]">
                    {item.version}
                  </span>
                  <span className="text-xs text-[var(--text-dim)]">{item.createdAt}</span>
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--text-primary)]">{item.task}</p>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.outputSummary}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <StatusBadge tone={item.status === 'success' ? 'success' : 'failed'} label={item.status} />
                <p className="text-xs text-[var(--text-dim)]">{item.attempts} attempts</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </GlassCard>
  )
}
