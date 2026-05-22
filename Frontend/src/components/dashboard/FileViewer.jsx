import { useMemo } from 'react'
import { FiDownload } from 'react-icons/fi'
import GlassCard from '../ui/GlassCard.jsx'
import CopyButton from '../ui/CopyButton.jsx'

const languageLabels = {
  js: 'JavaScript',
  jsx: 'React JSX',
  ts: 'TypeScript',
  tsx: 'React TSX',
  json: 'JSON',
}

const tokenClass = (type) => {
  if (type === 'keyword') return 'text-[#c4b5fd]'
  if (type === 'string') return 'text-[#86efac]'
  if (type === 'number') return 'text-[#fda4af]'
  if (type === 'comment') return 'text-[#64748b]'
  return 'text-[var(--text-primary)]'
}

const highlightLine = (line) => {
  const segments = []
  const regex =
    /(\/\/.*$|".*?"|'.*?'|`.*?`|\b(?:const|let|var|return|export|import|from|async|await|function|if|else|for|while|new|class|try|catch)\b|\b\d+\b)/g
  let lastIndex = 0

  line.replace(regex, (match, offset) => {
    if (offset > lastIndex) {
      segments.push({ type: 'plain', value: line.slice(lastIndex, offset) })
    }

    let type

    if (match.startsWith('//')) type = 'comment'
    else if (match.startsWith('"') || match.startsWith("'") || match.startsWith('`')) type = 'string'
    else if (/^\d+$/.test(match)) type = 'number'
    else type = 'keyword'

    segments.push({ type, value: match })
    lastIndex = offset + match.length
    return match
  })

  if (lastIndex < line.length) {
    segments.push({ type: 'plain', value: line.slice(lastIndex) })
  }

  return segments
}

export default function FileViewer({ files, activeFile, onChangeFile }) {
  const file = useMemo(
    () => files.find((item) => item.name === activeFile) || files[0],
    [activeFile, files],
  )

  const handleDownload = () => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = file.name
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <GlassCard className="overflow-hidden p-0">
      <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-dim)]">Project output</p>
          <h2 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">Generated files</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton value={file.content} />
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-white/20 hover:bg-white/10"
          >
            <FiDownload size={14} />
            Download
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-white/10 px-4 py-3">
        {files.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => onChangeFile(item.name)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              item.name === file.name
                ? 'bg-[rgba(99,102,241,0.18)] text-[var(--text-primary)]'
                : 'bg-white/5 text-[var(--text-secondary)] hover:bg-white/10 hover:text-[var(--text-primary)]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-[var(--text-dim)]">
        <span>{languageLabels[file.language] || file.language?.toUpperCase() || 'Plain text'}</span>
        <span>{file.content.split('\n').length} lines</span>
      </div>

      <div className="max-h-[32rem] overflow-auto px-0 py-0">
        <pre className="min-w-full bg-black/25 p-5 text-sm leading-7 text-[var(--text-primary)]">
          {file.content.split('\n').map((line, index) => (
            <div key={`${file.name}-${index}`} className="grid grid-cols-[48px_1fr] gap-4">
              <span className="select-none text-right text-[var(--text-dim)]">{index + 1}</span>
              <code className="whitespace-pre-wrap break-words">
                {highlightLine(line).map((segment, segmentIndex) => (
                  <span key={`${index}-${segmentIndex}`} className={tokenClass(segment.type)}>
                    {segment.value}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </pre>
      </div>
    </GlassCard>
  )
}
