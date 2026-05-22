import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore.js'

export function useCommandPalette() {
  const navigate = useNavigate()
  const isOpen = useAppStore((state) => state.commandPaletteOpen)
  const open = useAppStore((state) => state.openCommandPalette)
  const close = useAppStore((state) => state.closeCommandPalette)
  const runTask = useAppStore((state) => state.runTask)
  const clearTerminal = useAppStore((state) => state.clearTerminal)
  const focusHistory = useAppStore((state) => state.focusHistory)
  const toggleTheme = useAppStore((state) => state.toggleTheme)

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (isOpen) {
          close()
        } else {
          open()
        }
      }

      if (event.key === 'Escape' && isOpen) {
        close()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [close, isOpen, open])

  const executeAction = async (actionId) => {
    if (actionId === 'run') {
      await runTask()
      close()
      navigate('/workspace')
      return
    }

    if (actionId === 'clear') {
      clearTerminal()
      close()
      return
    }

    if (actionId === 'history') {
      focusHistory()
      close()
      navigate('/workspace')
      return
    }

    if (actionId === 'theme') {
      toggleTheme()
      close()
    }
  }

  return {
    isOpen,
    open,
    close,
    executeAction,
  }
}
