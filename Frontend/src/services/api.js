import axios from 'axios'
import { defaultFiles } from '../data/mockData.js'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
})

const agentOrder = ['Planner', 'Coder', 'Debugger', 'Reviewer']
const stageOrder = ['planning', 'running', 'debugging', 'reviewing']

const fallbackLogs = (task) => [
  { type: 'info', agent: 'Planner', message: `Mapped execution plan for "${task}".`, stage: 'planning' },
  { type: 'info', agent: 'Coder', message: 'Generated implementation patch and project-aware file updates.', stage: 'running' },
  { type: 'error', agent: 'Debugger', message: 'Detected a failing edge case. Retrying with healing strategy.', stage: 'debugging' },
  { type: 'success', agent: 'Debugger', message: 'Regression handled on retry attempt 2.', stage: 'debugging' },
  { type: 'success', agent: 'Reviewer', message: 'Approved final output and recorded handoff notes.', stage: 'reviewing' },
]

const inferType = (line = '') => {
  const normalized = line.toLowerCase()
  if (normalized.includes('error') || normalized.includes('fail')) {
    return 'error'
  }

  if (normalized.includes('success') || normalized.includes('done') || normalized.includes('approved')) {
    return 'success'
  }

  return 'info'
}

const parseFilesFromCode = (finalCode) => {
  if (!finalCode) {
    return defaultFiles
  }

  const fencedBlocks = [
    ...finalCode.matchAll(/(?:\/\/|#)\s*file:\s*([^\n]+)\n```(\w+)?\n([\s\S]*?)```/g),
  ]

  if (fencedBlocks.length > 0) {
    return fencedBlocks.map((match) => ({
      name: match[1].trim(),
      language: match[2] || 'txt',
      content: match[3].trimEnd(),
    }))
  }

  return [
    {
      name: 'orchesta-ai.generated.ts',
      language: 'ts',
      content: finalCode,
    },
  ]
}

const inferAgent = (line = '', index = 0) => {
  const normalized = line.toLowerCase()
  if (normalized.includes('planner')) return 'Planner'
  if (normalized.includes('coder')) return 'Coder'
  if (normalized.includes('executor') || normalized.includes('reflection') || normalized.includes('debugger')) return 'Debugger'
  if (normalized.includes('reviewer')) return 'Reviewer'
  return agentOrder[index % agentOrder.length]
}

const inferStage = (line = '', index = 0) => {
  const normalized = line.toLowerCase()
  if (normalized.includes('planner')) return 'planning'
  if (normalized.includes('coder') || normalized.includes('execution attempt')) return 'running'
  if (normalized.includes('reflection') || normalized.includes('executor') || normalized.includes('debugger')) return 'debugging'
  if (normalized.includes('reviewer') || normalized.includes('saved')) return 'reviewing'
  return stageOrder[index % stageOrder.length]
}

const normalizeLogs = (logs = [], task) => {
  if (!Array.isArray(logs) || logs.length === 0) {
    return fallbackLogs(task).map((log, index) => ({
      id: `${Date.now()}-${index}`,
      ...log,
      attempt: log.type === 'error' ? 1 : log.type === 'success' && log.agent === 'Debugger' ? 2 : 1,
    }))
  }

  return logs.map((entry, index) => {
    if (typeof entry === 'string') {
      return {
        id: `${Date.now()}-${index}`,
        type: inferType(entry),
        message: entry,
        agent: inferAgent(entry, index),
        stage: inferStage(entry, index),
        attempt: entry.toLowerCase().includes('attempt 2') || entry.toLowerCase().includes('retry') ? 2 : entry.toLowerCase().includes('attempt 3') ? 3 : 1,
      }
    }

      return {
        id: `${Date.now()}-${index}`,
        type: entry.type || inferType(entry.message || entry.output || ''),
        message: entry.message || entry.output || 'Execution update received.',
        agent: entry.agent || inferAgent(entry.message || entry.output || '', index),
        stage: entry.stage || inferStage(entry.message || entry.output || '', index),
        attempt: entry.attempt || 1,
      }
  })
}

export async function runTaskRequest(task) {
  try {
    const { data } = await api.post('/run-task', { task })

    const logs = normalizeLogs(data.logs, task)

    return {
      finalCode: data.final_code || '',
      output: data.output || 'Task completed successfully.',
      logs,
      files: parseFilesFromCode(data.final_code),
      status: (data.status || 'SUCCESS').toLowerCase(),
      details: data.details || {},
      source: 'api',
    }
  } catch (error) {
    const logs = normalizeLogs([], task)

    return {
      finalCode: defaultFiles.map((file) => file.content).join('\n'),
      output:
        'Backend was unavailable, so Orchesta-AI switched to a local simulation to keep the workspace interactive.',
      logs,
      files: defaultFiles,
      status: 'fallback',
      details: {
        attempts: 2,
      },
      source: 'fallback',
      error: error.message,
    }
  }
}
