import { useReducer } from 'react'
import { AppStateContext, appStateReducer, initialState } from './appStateStore.js'

export function AppStateProvider({ children }) {
  // useReducer 适合“状态很多、更新动作也很多”的场景。
  const [state, dispatch] = useReducer(appStateReducer, initialState)

  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  )
}
