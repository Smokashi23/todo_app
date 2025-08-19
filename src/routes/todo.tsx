import { createFileRoute, Link } from '@tanstack/react-router'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../store'
import { addTodo } from '../store/todoslice'
import { useState } from 'react'

export const Route = createFileRoute('/todo')({
  component: function TodoComponent() {
    const todos = useSelector((state: RootState) => state.todo.todos)
    const dispatch = useDispatch<AppDispatch>()
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    const handleAdd = () => {
      if (title.trim() && description.trim()) {
        dispatch(addTodo({ title, description }))
        setTitle('')
        setDescription('')
      }
    }

    return (
      <div>
        <h2 className="text-primary">Todos</h2>
        <div className="mb-3">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Title"
            className="form-control mb-2"
          />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Description"
            className="form-control mb-2"
          />
          <button
            onClick={handleAdd}
            className="btn btn-primary mb-3"
          >
            Add
          </button>
        </div>
        <ul className="list-group">
          {todos.map((todo) => (
            <li key={todo.id} className="list-group-item">
              <Link
                to={`/details/${todo.id}`}
                className="text-decoration-underline text-primary"
              >
                {todo.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  },
})
