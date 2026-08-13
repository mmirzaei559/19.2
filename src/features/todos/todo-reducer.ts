import { TodoActionType } from './todo-types'
import type { Todo, TodoAction, TodoState } from './todo-types'

const STORAGE_KEY = 'todos'

export const initialTodoState: TodoState = {
  todos: [],
  past: [],
  future: [],
}

function loadInitialTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as Todo[]
  } catch {
    return []
  }
}

export function createInitialState(): TodoState {
  return { todos: loadInitialTodos(), past: [], future: [] }
}

function createTodo(id: string, text: string): Todo {
  return { id, text, completed: false }
}

function pushHistory(state: TodoState, todos: Todo[]): Pick<TodoState, 'past' | 'future'> {
  return { past: [...state.past, state.todos], future: [] }
}

function addTodo(state: TodoState, id: string, text: string): TodoState {
  const trimmed = text.trim()
  if (!trimmed) return state
  const todos = [...state.todos, createTodo(id, trimmed)]
  return { todos, ...pushHistory(state, todos) }
}

function updateTodo(state: TodoState, id: string, text: string): TodoState {
  const trimmed = text.trim()
  if (!trimmed) return state
  const todos = state.todos.map((todo) => (todo.id === id ? { ...todo, text: trimmed } : todo))
  return { todos, ...pushHistory(state, todos) }
}

function toggleTodo(state: TodoState, id: string): TodoState {
  const todos = state.todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  )
  return { todos, ...pushHistory(state, todos) }
}

function removeTodo(state: TodoState, id: string): TodoState {
  const todos = state.todos.filter((todo) => todo.id !== id)
  return { todos, ...pushHistory(state, todos) }
}

function clearCompleted(state: TodoState): TodoState {
  const todos = state.todos.filter((todo) => !todo.completed)
  return { todos, ...pushHistory(state, todos) }
}

function undo(state: TodoState): TodoState {
  const previous = state.past.at(-1)
  if (!previous) return state
  return {
    todos: previous,
    past: state.past.slice(0, -1),
    future: [state.todos, ...state.future],
  }
}

function redo(state: TodoState): TodoState {
  const next = state.future[0]
  if (!next) return state
  return {
    todos: next,
    past: [...state.past, state.todos],
    future: state.future.slice(1),
  }
}

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case TodoActionType.ADD:
      return addTodo(state, action.id, action.text)
    case TodoActionType.UPDATE:
      return updateTodo(state, action.id, action.text)
    case TodoActionType.TOGGLE:
      return toggleTodo(state, action.id)
    case TodoActionType.REMOVE:
      return removeTodo(state, action.id)
    case TodoActionType.CLEAR_COMPLETED:
      return clearCompleted(state)
    case TodoActionType.UNDO:
      return undo(state)
    case TodoActionType.REDO:
      return redo(state)
    default:
      return state
  }
}
