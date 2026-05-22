const toneMap = {
  idle: 'bg-[rgba(255,255,255,0.08)] text-[var(--text-secondary)]',
  ready: 'bg-[rgba(255,255,255,0.08)] text-[var(--text-secondary)]',
  running: 'bg-[rgba(99,102,241,0.16)] text-[var(--primary)]',
  success: 'bg-[rgba(34,197,94,0.15)] text-[var(--success)]',
  failed: 'bg-[rgba(239,68,68,0.15)] text-[var(--error)]',
}

export default function StatusBadge({ label, tone = 'idle', pulse = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.26em] ${toneMap[tone] || toneMap.idle}`}
    >
      <span className={`h-2 w-2 rounded-full ${pulse ? 'animate-pulse' : ''} bg-current`} />
      {label}
    </span>
  )
}
