import { TodoActionType } from './todo-types'
import type { TodoAction } from './todo-types'

export const addTodo = (text: string): TodoAction => ({
  type: TodoActionType.ADD,
  id: crypto.randomUUID(),
  text,
})

export const updateTodo = (id: string, text: string): TodoAction => ({
  type: TodoActionType.UPDATE,
  id,
  text,
})

export const toggleTodo = (id: string): TodoAction => ({
  type: TodoActionType.TOGGLE,
  id,
})

export const removeTodo = (id: string): TodoAction => ({
  type: TodoActionType.REMOVE,
  id,
})

export const clearCompleted = (): TodoAction => ({
  type: TodoActionType.CLEAR_COMPLETED,
})

export const undo = (): TodoAction => ({
  type: TodoActionType.UNDO,
})

export const redo = (): TodoAction => ({
  type: TodoActionType.REDO,
})
