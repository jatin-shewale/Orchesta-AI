import { motion } from 'framer-motion'
import { FiMinus, FiSquare, FiX } from 'react-icons/fi'
import GlassCard from '../ui/GlassCard.jsx'
import TerminalLine from './TerminalLine.jsx'

export default function TerminalWindow({ logs }) {
  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="border-b border-white/10 bg-black/30 px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 text-[var(--text-dim)]">
            <FiMinus size={13} />
            <FiSquare size={11} />
            <FiX size={13} />
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="font-mono text-xs text-[var(--text-dim)]">orchesta-ai://workspace/self-healing-terminal</p>
          <p className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-[var(--text-dim)]">
            Live stream
          </p>
        </div>
      </div>

      <div className="terminal-grid max-h-[32rem] min-h-[26rem] overflow-y-auto px-3 py-3">
        {logs.map((line, index) => (
          <motion.div
            key={line.id || `${line.agent}-${index}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: Math.min(index * 0.02, 0.2) }}
          >
            <TerminalLine line={line} />
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
