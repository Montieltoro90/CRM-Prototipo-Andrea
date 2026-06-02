import { createContext, useContext, useReducer } from 'react'
import { INITIAL_PROSPECTS } from '../data/sampleData'

const CRMContext = createContext(null)
const STORAGE_KEY = 'crm_prospects'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : INITIAL_PROSPECTS
  } catch {
    return INITIAL_PROSPECTS
  }
}

function save(prospects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prospects))
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const next = [...state, action.payload]
      save(next)
      return next
    }
    case 'UPDATE': {
      const next = state.map(p => p.id === action.payload.id ? action.payload : p)
      save(next)
      return next
    }
    case 'DELETE': {
      const next = state.filter(p => p.id !== action.id)
      save(next)
      return next
    }
    case 'MOVE_STAGE': {
      const next = state.map(p =>
        p.id === action.id
          ? { ...p, stage: action.stage, updatedAt: new Date().toISOString() }
          : p
      )
      save(next)
      return next
    }
    default:
      return state
  }
}

export function CRMProvider({ children }) {
  const [prospects, dispatch] = useReducer(reducer, null, load)

  const addProspect = (data) => dispatch({
    type: 'ADD',
    payload: { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  })

  const updateProspect = (data) =>
    dispatch({ type: 'UPDATE', payload: { ...data, updatedAt: new Date().toISOString() } })

  const deleteProspect = (id) => dispatch({ type: 'DELETE', id })

  const moveStage = (id, stage) => dispatch({ type: 'MOVE_STAGE', id, stage })

  return (
    <CRMContext.Provider value={{ prospects, addProspect, updateProspect, deleteProspect, moveStage }}>
      {children}
    </CRMContext.Provider>
  )
}

export function useCRM() {
  return useContext(CRMContext)
}
