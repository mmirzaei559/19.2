import { useEffect, useReducer, useState, type FormEvent, type KeyboardEvent } from 'react'
import { createInitialState, todoReducer } from './todo-reducer'
import {
  addTodo,
  clearCompleted,
  redo,
  removeTodo,
  toggleTodo,
  undo,
  updateTodo,
} from './todo-actions'
import {
  selectCanRedo,
  selectCanUndo,
  selectCompletedCount,
  selectRemainingCount,
  selectVisibleTodos,
} from './todo-selectors'
import type { TodoFilter } from './todo-types'

const STORAGE_KEY = 'todos'

const FILTERS: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: 'همه' },
  { value: 'active', label: 'انجام نشده' },
  { value: 'completed', label: 'انجام شده' },
]

export function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, undefined, createInitialState)
  const [filter, setFilter] = useState<TodoFilter>('all')
  const [draft, setDraft] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.todos))
  }, [state.todos])

  const visibleTodos = selectVisibleTodos(state, filter)
  const remaining = selectRemainingCount(state)
  const completed = selectCompletedCount(state)
  const canUndo = selectCanUndo(state)
  const canRedo = selectCanRedo(state)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    dispatch(addTodo(draft))
    setDraft('')
  }

  function startEditing(id: string, text: string) {
    setEditingId(id)
    setEditingText(text)
  }

  function handleEditKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && editingId) {
      dispatch(updateTodo(editingId, editingText))
      setEditingId(null)
    }
    if (event.key === 'Escape') setEditingId(null)
  }

  return (
    <section className="scenario">
      <div className="todo-toolbar">
        <h2>سناریوی ۱: useReducer</h2>
        <span className="spacer" />
        <button type="button" onClick={() => dispatch(undo())} disabled={!canUndo}>
          ↩ Undo
        </button>
        <button type="button" onClick={() => dispatch(redo())} disabled={!canRedo}>
          ↪ Redo
        </button>
      </div>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="یک کار جدید بنویس..."
          aria-label="متن کار جدید"
        />
        <button type="submit" disabled={!draft.trim()}>
          افزودن
        </button>
      </form>

      <div className="todo-toolbar">
        <div className="todo-filters" role="group" aria-label="فیلتر کارها">
          {FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="spacer" />
        <button type="button" onClick={() => dispatch(clearCompleted())} disabled={completed === 0}>
          حذف انجام‌شده‌ها
        </button>
      </div>

      {visibleTodos.length === 0 ? (
        <p className="todo-empty">کاری در این فیلتر وجود ندارد.</p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={`todo-item${todo.completed ? ' completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                aria-label={`علامت‌گذاری ${todo.text}`}
              />
              {editingId === todo.id ? (
                <input
                  className="todo-edit-input"
                  value={editingText}
                  autoFocus
                  onChange={(event) => setEditingText(event.target.value)}
                  onBlur={() => setEditingId(null)}
                  onKeyDown={handleEditKeyDown}
                />
              ) : (
                <span
                  className="todo-text"
                  onDoubleClick={() => startEditing(todo.id, todo.text)}
                >
                  {todo.text}
                </span>
              )}
              <button type="button" onClick={() => dispatch(removeTodo(todo.id))}>
                حذف
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="todo-footer">
        <span>{remaining} باقی‌مانده</span>
        <span>·</span>
        <span>{completed} انجام‌شده</span>
        <span className="spacer" />
        <span>Undo: {state.past.length} · Redo: {state.future.length}</span>
      </div>
    </section>
  )
}
