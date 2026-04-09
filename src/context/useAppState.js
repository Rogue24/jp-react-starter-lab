import { useContext } from 'react'
import { AppStateContext } from './appStateStore.js'

export function useAppState() {
  const context = useContext(AppStateContext)

  if (!context) {
    throw new Error('useAppState 必须在 AppStateProvider 内部使用')
  }

  return context
}
