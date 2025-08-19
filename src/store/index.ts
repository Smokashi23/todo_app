import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './todoslice'

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('todos')
    if (serializedState === null) return undefined
    return { todo: { todos: JSON.parse(serializedState) } }
  } catch {
    return undefined
  }
}

const saveState = (state: any) => {
  try {
    localStorage.setItem('todos', JSON.stringify(state.todo.todos))
  } catch {}
}

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
  preloadedState: loadState(),
})

store.subscribe(() => {
  saveState(store.getState())
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
