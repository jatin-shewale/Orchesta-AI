import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard.jsx'
import StatusBadge from '../ui/StatusBadge.jsx'

export default function AgentPanel({ agents }) {
  return (
    <GlassCard className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-dim)]">Agent visualization</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">Live orchestration</h2>
        </div>
        <StatusBadge label="4 agents" tone="running" pulse />
      </div>

      <div className="space-y-3">
        {agents.map((agent, index) => {
          const Icon = agent.icon

          return (
            <motion.div
              key={agent.id}
              className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(99,102,241,0.14)] text-[var(--primary)]">
                    <Icon size={18} />
                    {agent.status === 'running' ? (
                      <span className="absolute inset-0 rounded-2xl border border-[rgba(99,102,241,0.5)] animate-ping" />
                    ) : null}
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">{agent.label}</p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{agent.detail}</p>
                  </div>
                </div>
                <StatusBadge
                  label={agent.status}
                  tone={agent.status}
                  pulse={agent.status === 'running'}
                />
              </div>
            </motion.div>
          )
        })}
      </div>
    </GlassCard>
  )
}
