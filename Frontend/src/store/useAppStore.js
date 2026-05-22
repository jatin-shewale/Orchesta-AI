import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { agentDefinitions, defaultFiles, seedHistory } from '../data/mockData.js'
import { runTaskRequest } from '../services/api.js'

const themeKey = 'orchesta-ai-theme'

const makeAgentState = () =>
  agentDefinitions.map((agent, index) => ({
    ...agent,
    status: index === 0 ? 'ready' : 'idle',
    detail: index === 0 ? 'Standing by for orchestration.' : 'Waiting for execution.',
  }))

const formatTime = () =>
  new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date())

const sleep = (delay) => new Promise((resolve) => window.setTimeout(resolve, delay))

const createRunRecord = ({ task, output, logs, files, status, attempts, parentId }) => ({
  id: `run-${Date.now()}`,
  parentId,
  version: parentId ? 'v' + (attempts || 1) : 'v1',
  task,
  createdAt: formatTime(),
  status,
  attempts,
  outputSummary: output,
  logs,
  files,
})

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme
  localStorage.setItem(themeKey, theme)
}

export const useAppStore = create(
  persist(
    (set, get) => ({
      currentTask: 'Build a self-healing fix for failing API auth tests and summarize the reasoning.',
      commandDraft: 'Build a self-healing fix for failing API auth tests and summarize the reasoning.',
      logs: [
        {
          id: 'boot-1',
          type: 'info',
          agent: 'Planner',
          message: 'Orchesta-AI booted. Ready for autonomous execution.',
          stage: 'idle',
          attempt: 1,
        },
      ],
      history: seedHistory,
      status: 'idle',
      theme: 'dark',
      agents: makeAgentState(),
      files: defaultFiles,
      activeFile: defaultFiles[0].name,
      activeRunId: seedHistory[0].id,
      commandPaletteOpen: false,
      historyFocusTick: 0,
      isRunning: false,
      setTheme: (theme) => {
        applyTheme(theme)
        set({ theme })
      },
      hydrateTheme: () => {
        const storedTheme = localStorage.getItem(themeKey) || 'dark'
        applyTheme(storedTheme)
        set({ theme: storedTheme })
      },
      toggleTheme: () => {
        const nextTheme = get().theme === 'dark' ? 'light' : 'dark'
        applyTheme(nextTheme)
        set({ theme: nextTheme })
      },
      setCommandDraft: (commandDraft) => set({ commandDraft }),
      setCurrentTask: (currentTask) => set({ currentTask, commandDraft: currentTask }),
      setActiveFile: (activeFile) => set({ activeFile }),
      openCommandPalette: () => set({ commandPaletteOpen: true }),
      closeCommandPalette: () => set({ commandPaletteOpen: false }),
      clearTerminal: () =>
        set({
          logs: [
            {
              id: `clear-${Date.now()}`,
              type: 'info',
              agent: 'Planner',
              message: 'Terminal cleared. History preserved.',
              stage: 'idle',
              attempt: 1,
            },
          ],
          status: 'idle',
          agents: makeAgentState(),
        }),
      focusHistory: () => set((state) => ({ historyFocusTick: state.historyFocusTick + 1 })),
      reopenRun: (runId) => {
        const run = get().history.find((item) => item.id === runId)

        if (!run) {
          return
        }

        set({
          activeRunId: run.id,
          currentTask: run.task,
          commandDraft: run.task,
          logs: run.logs.map((log, index) => ({
            id: `${run.id}-${index}`,
            ...log,
          })),
          files: run.files?.length ? run.files : defaultFiles,
          activeFile: run.files?.[0]?.name || defaultFiles[0].name,
          status: run.status === 'success' ? 'success' : run.status === 'failed' ? 'failed' : 'idle',
        })
      },
      runTask: async (taskOverride) => {
        const task = (taskOverride || get().commandDraft || get().currentTask).trim()

        if (!task || get().isRunning) {
          return
        }

        set({
          currentTask: task,
          commandDraft: task,
          status: 'planning',
          isRunning: true,
          logs: [
            {
              id: `prompt-${Date.now()}`,
              type: 'info',
              agent: 'Planner',
              message: `$ orchesta-ai run "${task}"`,
              stage: 'planning',
              attempt: 1,
            },
          ],
          agents: makeAgentState().map((agent) => ({
            ...agent,
            status: agent.id === 'Planner' ? 'running' : 'idle',
            detail: agent.id === 'Planner' ? 'Creating execution strategy.' : 'Waiting for execution.',
          })),
        })

        const response = await runTaskRequest(task)
        let highestAttempt = response.details?.attempts || 1

        for (const log of response.logs) {
          highestAttempt = Math.max(highestAttempt, log.attempt || 1)

          set((state) => ({
            logs: [...state.logs, { ...log, revealedText: '' }],
            status: log.stage || state.status,
            agents: state.agents.map((agent) => {
              if (agent.id === log.agent) {
                return {
                  ...agent,
                  status: log.type === 'error' ? 'failed' : log.type === 'success' ? 'success' : 'running',
                  detail: log.message,
                }
              }

              if (log.agent === 'Debugger' && log.type === 'success' && agent.id === 'Reviewer') {
                return {
                  ...agent,
                  status: 'running',
                  detail: 'Review queued after debugger recovery.',
                }
              }

              return agent
            }),
          }))

          for (let index = 1; index <= log.message.length; index += 1) {
            set((state) => ({
              logs: state.logs.map((item) =>
                item.id === log.id
                  ? {
                      ...item,
                      revealedText: log.message.slice(0, index),
                    }
                  : item,
              ),
            }))

            await sleep(log.message.length > 90 ? 8 : 14)
          }

          await sleep(120)
        }

        const finalStatus = response.status === 'failed' ? 'failed' : 'success'
        const parentRun = get().history[0]
        const runRecord = createRunRecord({
          task,
          output: response.output,
          logs: response.logs,
          files: response.files,
          status: finalStatus,
          attempts: highestAttempt,
          parentId: parentRun?.task === task ? parentRun.id : null,
        })

        set((state) => ({
          history: [runRecord, ...state.history],
          status: finalStatus,
          isRunning: false,
          files: response.files?.length ? response.files : defaultFiles,
          activeFile: response.files?.[0]?.name || defaultFiles[0].name,
          activeRunId: runRecord.id,
          agents: state.agents.map((agent) => ({
            ...agent,
            status:
              agent.id === 'Reviewer'
                ? finalStatus
                : agent.status === 'failed'
                  ? finalStatus === 'failed'
                    ? 'failed'
                    : 'success'
                  : agent.status,
            detail:
              agent.id === 'Reviewer'
                ? finalStatus === 'failed'
                  ? response.details?.last_error || 'Run ended with a failed review cycle.'
                  : 'Final review completed and archived.'
                : agent.detail,
          })),
          logs: [
            ...state.logs,
            {
              id: `summary-${Date.now()}`,
              type: finalStatus === 'failed' ? 'error' : response.source === 'fallback' ? 'info' : 'success',
              agent: 'Reviewer',
              message: response.output,
              stage: finalStatus,
              attempt: highestAttempt,
              revealedText: response.output,
            },
          ],
        }))
      },
    }),
    {
      name: 'orchesta-ai-workspace',
      partialize: (state) => ({
        history: state.history,
        theme: state.theme,
        currentTask: state.currentTask,
        commandDraft: state.commandDraft,
        files: state.files,
        activeFile: state.activeFile,
        activeRunId: state.activeRunId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme || 'dark')
        }
      },
    },
  ),
)
