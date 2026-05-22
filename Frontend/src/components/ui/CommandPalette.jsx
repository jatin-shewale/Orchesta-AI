import { AnimatePresence, motion } from 'framer-motion'
import { FiCommand } from 'react-icons/fi'
import { commandPaletteActions } from '../../data/mockData.js'
import { useCommandPalette } from '../../hooks/useCommandPalette.js'

export default function CommandPalette() {
  const { isOpen, close, executeAction } = useCommandPalette()

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[rgba(3,8,20,0.68)] px-4 pt-24 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="glass-panel w-full max-w-2xl overflow-hidden border-white/15"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(99,102,241,0.16)] text-[var(--primary)]">
                <FiCommand size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">Command Palette</p>
                <p className="text-sm text-[var(--text-secondary)]">Ctrl + K to move through the workspace faster.</p>
              </div>
            </div>

            <div className="space-y-2 p-3">
              {commandPaletteActions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => executeAction(action.id)}
                  className="flex w-full items-center justify-between rounded-2xl border border-transparent bg-white/0 px-4 py-3 text-left transition hover:border-white/10 hover:bg-white/5"
                >
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{action.title}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{action.description}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-[var(--text-secondary)]">
                    {action.shortcut}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
