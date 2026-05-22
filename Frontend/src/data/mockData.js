import {
  FiActivity,
  FiCommand,
  FiCpu,
  FiLayers,
  FiRefreshCcw,
  FiShield,
  FiZap,
} from 'react-icons/fi'

export const featureCards = [
  {
    title: 'Autonomous Repair Loops',
    description:
      'Planner, coder, debugger, and reviewer agents coordinate retries until the task lands in a shippable state.',
    icon: FiRefreshCcw,
  },
  {
    title: 'Live Terminal Intelligence',
    description:
      'Trace each decision with streaming logs, agent handoffs, and versioned execution details inside one workspace.',
    icon: FiCommand,
  },
  {
    title: 'Operational Visibility',
    description:
      'See which agent is active, what changed, which attempt failed, and how the system recovered in real time.',
    icon: FiActivity,
  },
  {
    title: 'Project-Aware Output',
    description:
      'Open generated files, compare versions, and share code artifacts without leaving the execution flow.',
    icon: FiLayers,
  },
]

export const workflowSteps = [
  {
    step: '01',
    title: 'Describe the outcome',
    description:
      'Write a product task, bug report, or feature request in natural language.',
  },
  {
    step: '02',
    title: 'Watch agents coordinate',
    description:
      'Orchesta-AI spins up specialists that plan, implement, validate, and review your task.',
  },
  {
    step: '03',
    title: 'Review versions and files',
    description:
      'Inspect retries, open outputs, and track the version lineage across runs.',
  },
]

export const testimonials = [
  {
    name: 'Maya Chen',
    role: 'VP Engineering, Subgrid',
    quote:
      'Orchesta-AI gave our release team a calm, visible way to automate high-volume bugfix work without sacrificing trust.',
  },
  {
    name: 'Rohan Patel',
    role: 'Founding Engineer, Northstar',
    quote:
      'It feels like watching a top-tier engineer narrate their process while shipping. The terminal is addictive.',
  },
  {
    name: 'Isabella Reed',
    role: 'Platform Lead, CircuitOS',
    quote:
      'Retries, version history, and file inspection turned AI coding from a black box into an operable system.',
  },
]

export const commandPaletteActions = [
  {
    id: 'run',
    title: 'Run Task',
    shortcut: 'Enter',
    description: 'Execute the current prompt in Orchesta-AI.',
  },
  {
    id: 'clear',
    title: 'Clear Terminal',
    shortcut: 'Del',
    description: 'Reset visible terminal output while keeping history.',
  },
  {
    id: 'history',
    title: 'Open History',
    shortcut: 'H',
    description: 'Focus the run history and reopen previous attempts.',
  },
  {
    id: 'theme',
    title: 'Toggle Theme',
    shortcut: 'T',
    description: 'Switch between dark and light workspace themes.',
  },
]

export const seedHistory = [
  {
    id: 'run-1003',
    parentId: 'run-1002',
    version: 'v3',
    task: 'Add retry-aware agent orchestration metrics and exportable traces.',
    createdAt: '2m ago',
    status: 'success',
    attempts: 3,
    outputSummary: 'Tracing pipeline shipped with healing retries and metrics dashboard.',
    logs: [
      { type: 'info', agent: 'Planner', message: 'Decomposed telemetry and retry plan.' },
      { type: 'success', agent: 'Coder', message: 'Implemented metrics collector and export actions.' },
      { type: 'success', agent: 'Reviewer', message: 'Validated observability and handoff notes.' },
    ],
    files: [
      {
        name: 'metrics.ts',
        language: 'ts',
        content:
          "export const summarizeAttempts = (runs) => runs.map((run) => ({ id: run.id, retries: run.attempts - 1 }))\n",
      },
    ],
  },
  {
    id: 'run-1002',
    parentId: 'run-1001',
    version: 'v2',
    task: 'Add retry-aware agent orchestration metrics and exportable traces.',
    createdAt: '18m ago',
    status: 'failed',
    attempts: 2,
    outputSummary: 'Initial export flow failed schema validation during review.',
    logs: [
      { type: 'info', agent: 'Planner', message: 'Sketched telemetry architecture.' },
      { type: 'error', agent: 'Reviewer', message: 'Schema mismatch detected in exported trace format.' },
    ],
    files: [
      {
        name: 'trace-export.ts',
        language: 'ts',
        content:
          "export const exportTrace = (trace) => JSON.stringify({ version: 1, trace }, null, 2)\n",
      },
    ],
  },
  {
    id: 'run-1001',
    parentId: null,
    version: 'v1',
    task: 'Add retry-aware agent orchestration metrics and exportable traces.',
    createdAt: '45m ago',
    status: 'success',
    attempts: 1,
    outputSummary: 'Baseline telemetry events shipped without export support.',
    logs: [
      { type: 'success', agent: 'Coder', message: 'Delivered baseline telemetry events.' },
    ],
    files: [
      {
        name: 'telemetry.ts',
        language: 'ts',
        content: "export const TELEMETRY_CHANNEL = 'orchesta-ai:runs'\n",
      },
    ],
  },
]

export const defaultFiles = [
  {
    name: 'orchesta-ai-run.ts',
    language: 'ts',
    content: `export async function executeTask(task: string) {
  const agents = ['Planner', 'Coder', 'Debugger', 'Reviewer']

  for (const agent of agents) {
    console.log(\`[\${agent}] processing: \${task}\`)
  }

  return {
    status: 'success',
    task,
  }
}
`,
  },
  {
    name: 'healing-policy.json',
    language: 'json',
    content: `{
  "maxRetries": 3,
  "strategy": "self-heal",
  "agents": ["Planner", "Coder", "Debugger", "Reviewer"]
}
`,
  },
]

export const demoTerminalLines = [
  '$ orchesta-ai run "Refactor auth service and heal failing tests"',
  'Planner :: decomposing task graph and dependency edges',
  'Coder   :: generating patch set for auth hooks and middleware',
  'Debugger:: replaying failing suite and applying retry strategy',
  'Reviewer:: validating diff quality before finalizing output',
]

export const stats = [
  { label: 'Autonomous runs', value: '12.4k+' },
  { label: 'Median recovery time', value: '46s' },
  { label: 'Engineer hours saved', value: '3.2k' },
]

export const statusLabels = {
  idle: 'Ready',
  planning: 'Planning...',
  running: 'Running...',
  debugging: 'Debugging...',
  reviewing: 'Reviewing...',
  success: 'Completed',
  failed: 'Needs Attention',
}

export const agentDefinitions = [
  { id: 'Planner', label: 'Planner', icon: FiCpu },
  { id: 'Coder', label: 'Coder', icon: FiZap },
  { id: 'Debugger', label: 'Debugger', icon: FiShield },
  { id: 'Reviewer', label: 'Reviewer', icon: FiLayers },
]
