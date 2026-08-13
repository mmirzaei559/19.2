export interface Todo {
  id: string
  text: string
  completed: boolean
}

export type TodoFilter = 'all' | 'active' | 'completed'

export interface TodoState {
  todos: Todo[]
  past: Todo[][]
  future: Todo[][]
}

export const TodoActionType = {
  ADD: 'todo/add',
  UPDATE: 'todo/update',
  TOGGLE: 'todo/toggle',
  REMOVE: 'todo/remove',
  CLEAR_COMPLETED: 'todo/clearCompleted',
  UNDO: 'todo/undo',
  REDO: 'todo/redo',
} as const

export type TodoAction =
  | { type: typeof TodoActionType.ADD; id: string; text: string }
  | { type: typeof TodoActionType.UPDATE; id: string; text: string }
  | { type: typeof TodoActionType.TOGGLE; id: string }
  | { type: typeof TodoActionType.REMOVE; id: string }
  | { type: typeof TodoActionType.CLEAR_COMPLETED }
  | { type: typeof TodoActionType.UNDO }
  | { type: typeof TodoActionType.REDO }
