import { FiArrowRight, FiCommand } from 'react-icons/fi'

const suggestions = [
  'Fix failing auth tests and patch middleware edge cases',
  'Generate a resilient dashboard API and review the code quality',
  'Refactor notification service with retry-safe webhooks',
]

export default function CommandComposer({
  value,
  onChange,
  onRun,
  isRunning,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-[28px] border border-white/10 bg-black/20 p-4 sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-[var(--primary)]">
          <FiCommand size={18} />
        </div>
        <div className="flex-1">
          <p className="mb-2 text-xs uppercase tracking-[0.32em] text-[var(--text-dim)]">Task prompt</p>
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Tell Orchesta-AI what to build, fix, or heal..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-dim)] sm:text-base"
          />
        </div>
        <button
          type="button"
          onClick={onRun}
          disabled={isRunning}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isRunning ? 'Running...' : 'Run Task'}
          <FiArrowRight size={16} />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onChange(suggestion)}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-[var(--text-secondary)] transition hover:border-white/20 hover:bg-white/10 hover:text-[var(--text-primary)]"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}
