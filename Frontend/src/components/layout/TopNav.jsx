import { Link, NavLink } from 'react-router-dom'
import { FiArrowRight, FiCommand } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle.jsx'

export default function TopNav({ compact = false }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--panel-strong)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(99,102,241,0.95),rgba(56,189,248,0.9))] text-white shadow-[0_20px_45px_rgba(99,102,241,0.35)]">
            <FiCommand size={18} />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">Orchesta-AI</p>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-dim)]">Self-healing coding system</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {!compact ? (
            <>
              <a href="#features" className="nav-link">Features</a>
              <a href="#how-it-works" className="nav-link">How it works</a>
              <a href="#contact" className="nav-link">Contact</a>
            </>
          ) : (
            <>
              <NavLink to="/" className="nav-link">Landing</NavLink>
              <NavLink to="/workspace" className="nav-link">Workspace</NavLink>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/workspace"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:bg-[var(--primary-strong)]"
          >
            Start Building
            <FiArrowRight size={15} />
          </Link>
        </div>
      </div>
    </header>
  )
}
