const toneMap = {
  success: 'text-[var(--success)]',
  error: 'text-[var(--error)]',
  info: 'text-[var(--text-secondary)]',
}

export default function TerminalLine({ line }) {
  const displayMessage = line.revealedText || line.message

  return (
    <div className="grid grid-cols-[110px_90px_1fr] gap-3 rounded-2xl px-3 py-2 text-xs sm:text-sm">
      <span className="text-[var(--text-dim)]">{`Attempt ${line.attempt || 1}`}</span>
      <span className="font-medium text-[var(--primary-soft)]">{line.agent}</span>
      <span className={`font-mono ${toneMap[line.type] || toneMap.info}`}>{displayMessage}</span>
    </div>
  )
}
