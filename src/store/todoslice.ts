import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Todo {
  id: string
  title: string
  description: string
}

interface TodoState {
  todos: Todo[]
}

const initialState: TodoState = {
  todos: [
    { id: '1', title: 'Yogo Practice', description: 'Try to do a headstand.' },
    { id: '2', title: 'Attend standup call', description: 'Attend the standup call at 10:00 AM.' },
  ],
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<Omit<Todo, 'id'>>) => {
      state.todos.push({
        id: String(Date.now()),
        ...action.payload,
      })
    },
  },
})

export const { addTodo } = todoSlice.actions
export default todoSlice.reducer
