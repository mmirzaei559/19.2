import { ThemeProvider } from './features/theme/ThemeContext'
import { ThemeApp } from './features/theme/ThemeApp'
import { TodoApp } from './features/todos/TodoApp'
import './App.css'

function App() {
  return (
    <ThemeProvider>
      <main className="app">
        <h1>React 19 — useReducer و Context</h1>
        <TodoApp />
        <ThemeApp />
      </main>
    </ThemeProvider>
  )
}

export default App
