import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { loadState, saveState, clearState } from '../utils/calc'

const initialState = {
  ageGroup: null,
  answers: [], // [score1, score2, ...] length 9
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_AGE':
      return { ...state, ageGroup: action.payload }
    case 'SET_ANSWER':
      const idx = action.payload.index
      const score = action.payload.score
      const next = [...(state.answers || [])]
      next[idx] = score
      return { ...state, answers: next }
    case 'RESET':
      return initialState
    case 'HYDRATE':
      return { ...state, ...action.payload }
    default:
      return state
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    const saved = loadState()
    if (saved && (saved.ageGroup || (saved.answers && saved.answers.length > 0))) {
      dispatch({
        type: 'HYDRATE',
        payload: {
          ageGroup: saved.ageGroup ?? null,
          answers: Array.isArray(saved.answers) ? saved.answers : [],
        },
      })
    }
  }, [])

  useEffect(() => {
    if (state.ageGroup != null || (state.answers && state.answers.length > 0)) {
      saveState({ ageGroup: state.ageGroup, answers: state.answers || [] })
    } else {
      clearState()
    }
  }, [state.ageGroup, state.answers])

  const setAgeGroup = (age) => dispatch({ type: 'SET_AGE', payload: age })
  const setAnswer = (index, score) => dispatch({ type: 'SET_ANSWER', payload: { index, score } })
  const reset = () => {
    clearState()
    dispatch({ type: 'RESET' })
  }

  const value = {
    ageGroup: state.ageGroup,
    answers: state.answers || [],
    setAgeGroup,
    setAnswer,
    reset,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
