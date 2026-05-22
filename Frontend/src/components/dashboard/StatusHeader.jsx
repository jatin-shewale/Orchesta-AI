import { FiActivity, FiCheckCircle, FiLoader, FiShield } from 'react-icons/fi'
import { statusLabels } from '../../data/mockData.js'
import StatusBadge from '../ui/StatusBadge.jsx'

const iconMap = {
  idle: FiShield,
  planning: FiLoader,
  running: FiActivity,
  debugging: FiLoader,
  reviewing: FiLoader,
  success: FiCheckCircle,
  failed: FiShield,
}

export default function StatusHeader({ status, currentTask, isRunning }) {
  const StatusIcon = iconMap[status] || FiShield

  return (
    <div className="glass-panel flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(99,102,241,0.16)] text-[var(--primary)]">
          <StatusIcon className={isRunning ? 'animate-spin-slow' : ''} size={22} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--text-dim)]">Runtime status</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            {statusLabels[status]}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-[var(--text-secondary)] sm:text-base">
            {currentTask}
          </p>
        </div>
      </div>

      <StatusBadge label={statusLabels[status]} tone={isRunning ? 'running' : status === 'success' ? 'success' : 'idle'} pulse={isRunning} />
    </div>
  )
}
