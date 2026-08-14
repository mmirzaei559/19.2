import { ThemeProvider } from './features/theme/ThemeProvider'
import { ThemeApp } from './features/theme/ThemeApp'
import { TodoApp } from './features/todos/TodoApp'
import { FormDemo } from './features/imperative/FormDemo'
import { RefManager } from './features/refs/RefManager'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <main className="app">
        <h1>React 19 — Hooks پیشرفته</h1>
        <TodoApp />
        <ThemeApp />
        <FormDemo />
        <RefManager />
      </main>
    </ThemeProvider>
  )
}

export default App
