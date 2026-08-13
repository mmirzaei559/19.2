import type { Todo, TodoFilter, TodoState } from './todo-types'

export function selectVisibleTodos(state: TodoState, filter: TodoFilter): Todo[] {
  switch (filter) {
    case 'active':
      return state.todos.filter((todo) => !todo.completed)
    case 'completed':
      return state.todos.filter((todo) => todo.completed)
    default:
      return state.todos
  }
}

export function selectRemainingCount(state: TodoState): number {
  return state.todos.filter((todo) => !todo.completed).length
}

export function selectCompletedCount(state: TodoState): number {
  return state.todos.length - selectRemainingCount(state)
}

export function selectCanUndo(state: TodoState): boolean {
  return state.past.length > 0
}

export function selectCanRedo(state: TodoState): boolean {
  return state.future.length > 0
}
