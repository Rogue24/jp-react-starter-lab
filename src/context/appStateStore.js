import { createContext } from 'react'
import { lessons } from '../data/lessons.js'

export const AppStateContext = createContext(null)

export const initialState = {
  focusMode: false,
  completedLessons: 1,
  streakDays: 3,
  currentTrack: '组件、路由与状态',
}

export function appStateReducer(state, action) {
  switch (action.type) {
    case 'toggle_focus_mode':
      return {
        ...state,
        focusMode: !state.focusMode,
      }
    case 'complete_lesson':
      return {
        ...state,
        completedLessons: Math.min(state.completedLessons + 1, lessons.length),
      }
    case 'increase_streak':
      return {
        ...state,
        streakDays: state.streakDays + 1,
      }
    case 'set_track':
      return {
        ...state,
        currentTrack: action.payload,
      }
    case 'reset_demo':
      return initialState
    default:
      return state
  }
}
