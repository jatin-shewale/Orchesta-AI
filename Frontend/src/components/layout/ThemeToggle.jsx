import { FiMoon, FiSun } from 'react-icons/fi'
import { useAppStore } from '../../store/useAppStore.js'

export default function ThemeToggle() {
  const theme = useAppStore((state) => state.theme)
  const toggleTheme = useAppStore((state) => state.toggleTheme)

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[var(--text-primary)] transition hover:border-white/20 hover:bg-white/10"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <FiMoon size={16} /> : <FiSun size={16} />}
      <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
    </button>
  )
}
