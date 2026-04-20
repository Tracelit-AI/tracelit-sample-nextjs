import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { Todo, getTodos, createTodo, updateTodo, deleteTodo } from '@/lib/todos'

export function Dashboard() {
  const { session, logout } = useAuth()
  const [todos, setTodos] = useState<Todo[]>(() => session ? getTodos(session.userId) : [])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editId, setEditId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all')

  function refresh() {
    if (session) setTodos(getTodos(session.userId))
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!session || !title.trim()) return
    createTodo(session.userId, title.trim(), description.trim())
    setTitle('')
    setDescription('')
    refresh()
  }

  function handleToggle(id: string, completed: boolean) {
    updateTodo(id, { completed: !completed })
    refresh()
  }

  function handleDelete(id: string) {
    deleteTodo(id)
    refresh()
  }

  function startEdit(todo: Todo) {
    setEditId(todo.id)
    setEditTitle(todo.title)
    setEditDesc(todo.description)
  }

  function handleEditSave(id: string) {
    updateTodo(id, { title: editTitle.trim(), description: editDesc.trim() })
    setEditId(null)
    refresh()
  }

  const filtered = todos.filter((t) =>
    filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed
  )

  const planColors: Record<string, string> = {
    free: 'bg-gray-700 text-gray-300',
    pro: 'bg-emerald-900 text-emerald-300',
    enterprise: 'bg-amber-900 text-amber-300',
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-emerald-500 rounded-lg" />
            <span className="font-bold text-white">Tracelit Demo</span>
            <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full font-mono">Pages Router</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-white">{session?.name}</p>
              <p className="text-xs text-gray-400">{session?.email}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${planColors[session?.plan || 'free']}`}>
              {session?.plan}
            </span>
            <button
              onClick={logout}
              className="text-sm text-gray-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Create form */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">New task</h2>
          <form onSubmit={handleCreate} className="space-y-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title…"
              className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
            />
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition text-sm"
            >
              Add task
            </button>
          </form>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 mb-4 bg-gray-900 border border-gray-800 rounded-xl p-1 w-fit">
          {(['all', 'active', 'done'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition ${
                filter === f ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Stats */}
        <p className="text-xs text-gray-500 mb-4">
          {todos.filter((t) => !t.completed).length} active · {todos.filter((t) => t.completed).length} completed · {todos.length} total
        </p>

        {/* Todo list */}
        <div className="space-y-2">
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-600">
              <p className="text-4xl mb-3">✓</p>
              <p className="text-sm">No tasks here</p>
            </div>
          )}

          {filtered.map((todo) => (
            <div
              key={todo.id}
              className={`bg-gray-900 border rounded-xl p-4 transition ${
                todo.completed ? 'border-gray-800 opacity-60' : 'border-gray-700'
              }`}
            >
              {editId === todo.id ? (
                <div className="space-y-2">
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditSave(todo.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-lg transition font-medium"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs rounded-lg transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggle(todo.id, todo.completed)}
                    className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition ${
                      todo.completed
                        ? 'bg-emerald-600 border-emerald-600'
                        : 'border-gray-600 hover:border-emerald-500'
                    }`}
                  >
                    {todo.completed && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium text-sm ${todo.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                      {todo.title}
                    </p>
                    {todo.description && (
                      <p className="text-xs text-gray-500 mt-0.5">{todo.description}</p>
                    )}
                    <p className="text-xs text-gray-600 mt-1">
                      {new Date(todo.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => startEdit(todo)}
                      className="p-1.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded-lg transition"
                      title="Edit"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-950 rounded-lg transition"
                      title="Delete"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
