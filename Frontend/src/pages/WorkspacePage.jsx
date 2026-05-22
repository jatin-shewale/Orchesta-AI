import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import TopNav from '../components/layout/TopNav.jsx'
import StatusHeader from '../components/dashboard/StatusHeader.jsx'
import CommandComposer from '../components/terminal/CommandComposer.jsx'
import TerminalWindow from '../components/terminal/TerminalWindow.jsx'
import AgentPanel from '../components/dashboard/AgentPanel.jsx'
import TaskHistory from '../components/dashboard/TaskHistory.jsx'
import VersionTree from '../components/dashboard/VersionTree.jsx'
import FileViewer from '../components/dashboard/FileViewer.jsx'
import { useAppStore } from '../store/useAppStore.js'

export default function WorkspacePage() {
  const historyRef = useRef(null)
  const currentTask = useAppStore((state) => state.currentTask)
  const commandDraft = useAppStore((state) => state.commandDraft)
  const logs = useAppStore((state) => state.logs)
  const history = useAppStore((state) => state.history)
  const status = useAppStore((state) => state.status)
  const files = useAppStore((state) => state.files)
  const activeFile = useAppStore((state) => state.activeFile)
  const activeRunId = useAppStore((state) => state.activeRunId)
  const agents = useAppStore((state) => state.agents)
  const isRunning = useAppStore((state) => state.isRunning)
  const historyFocusTick = useAppStore((state) => state.historyFocusTick)
  const setCommandDraft = useAppStore((state) => state.setCommandDraft)
  const runTask = useAppStore((state) => state.runTask)
  const setActiveFile = useAppStore((state) => state.setActiveFile)
  const reopenRun = useAppStore((state) => state.reopenRun)
  const toggleTheme = useAppStore((state) => state.toggleTheme)

  useEffect(() => {
    if (historyFocusTick > 0) {
      historyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [historyFocusTick])

  return (
    <motion.div
      className="min-h-screen bg-[var(--bg)] pb-12 text-[var(--text-primary)]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
    >
      <TopNav compact />

      <main className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <StatusHeader status={status} currentTask={currentTask} isRunning={isRunning} />

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <CommandComposer
              value={commandDraft}
              onChange={setCommandDraft}
              onRun={() => runTask()}
              isRunning={isRunning}
            />
            <TerminalWindow logs={logs} />
          </div>

          <div className="space-y-6">
            <AgentPanel agents={agents} />
            <div className="glass-panel flex items-center justify-between p-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-dim)]">Workspace actions</p>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">Use the command palette to run tasks, clear the terminal, or jump to history.</p>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[var(--text-primary)] transition hover:border-white/20 hover:bg-white/10"
              >
                Toggle Theme
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <TaskHistory history={history} activeRunId={activeRunId} onOpen={reopenRun} historyRef={historyRef} />
          <VersionTree history={history} currentTask={currentTask} />
        </section>

        <section className="mt-6">
          <FileViewer files={files} activeFile={activeFile} onChangeFile={setActiveFile} />
        </section>
      </main>
    </motion.div>
  )
}
