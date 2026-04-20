export interface Todo {
  id: string
  userId: string
  title: string
  description: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

const TODOS_KEY = 'tl_todos'

export function getTodos(userId: string): Todo[] {
  if (typeof window === 'undefined') return []
  try {
    const all: Todo[] = JSON.parse(localStorage.getItem(TODOS_KEY) || '[]')
    return all.filter((t) => t.userId === userId)
  } catch {
    return []
  }
}

function getAllTodos(): Todo[] {
  try {
    return JSON.parse(localStorage.getItem(TODOS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(TODOS_KEY, JSON.stringify(todos))
}

export function createTodo(userId: string, title: string, description: string): Todo {
  const todo: Todo = {
    id: `todo_${Date.now()}`,
    userId,
    title,
    description,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  saveTodos([...getAllTodos(), todo])
  return todo
}

export function updateTodo(id: string, updates: Partial<Pick<Todo, 'title' | 'description' | 'completed'>>): Todo | null {
  const todos = getAllTodos()
  const idx = todos.findIndex((t) => t.id === id)
  if (idx === -1) return null
  todos[idx] = { ...todos[idx], ...updates, updatedAt: new Date().toISOString() }
  saveTodos(todos)
  return todos[idx]
}

export function deleteTodo(id: string): boolean {
  const todos = getAllTodos()
  const filtered = todos.filter((t) => t.id !== id)
  if (filtered.length === todos.length) return false
  saveTodos(filtered)
  return true
}
