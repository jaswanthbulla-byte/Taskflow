import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'

const TaskContext = createContext(null)

const PRIORITIES = ['low', 'medium', 'high']

function seedTasks() {
  const today = new Date()
  const iso = (days) => {
    const d = new Date(today)
    d.setDate(d.getDate() + days)
    return d.toISOString().slice(0, 10)
  }
  return [
    {
      id: crypto.randomUUID(),
      title: 'Wireframe the onboarding flow',
      notes: 'Sketch the three-step signup and first-task walkthrough.',
      dueDate: iso(2),
      priority: 'high',
      completed: false,
      createdAt: Date.now() - 86400000 * 3,
    },
    {
      id: crypto.randomUUID(),
      title: 'Review Marisol’s pull request',
      notes: 'Focus on the drag-and-drop reorder logic.',
      dueDate: iso(0),
      priority: 'medium',
      completed: false,
      createdAt: Date.now() - 86400000 * 2,
    },
    {
      id: crypto.randomUUID(),
      title: 'Pay studio rent',
      notes: '',
      dueDate: iso(-1),
      priority: 'high',
      completed: false,
      createdAt: Date.now() - 86400000 * 5,
    },
    {
      id: crypto.randomUUID(),
      title: 'Write release notes for v2.3',
      notes: 'Mention the new filters and the calendar sync fix.',
      dueDate: iso(5),
      priority: 'low',
      completed: true,
      createdAt: Date.now() - 86400000 * 6,
    },
    {
      id: crypto.randomUUID(),
      title: 'Book flights for the Lisbon offsite',
      notes: '',
      dueDate: iso(9),
      priority: 'medium',
      completed: false,
      createdAt: Date.now() - 86400000,
    },
    {
      id: crypto.randomUUID(),
      title: 'Archive last quarter’s design files',
      notes: '',
      dueDate: iso(-4),
      priority: 'low',
      completed: true,
      createdAt: Date.now() - 86400000 * 9,
    },
  ]
}

export function TaskProvider({ children }) {
  const { user } = useAuth()
  const storageKey = user ? `taskflow.tasks.${user.id}` : null
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    if (!storageKey) {
      setTasks([])
      return
    }
    const stored = localStorage.getItem(storageKey)
    if (stored) {
      setTasks(JSON.parse(stored))
    } else {
      const seeded = seedTasks()
      setTasks(seeded)
      localStorage.setItem(storageKey, JSON.stringify(seeded))
    }
  }, [storageKey])

  useEffect(() => {
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(tasks))
  }, [tasks, storageKey])

  const value = useMemo(
    () => ({
      tasks,
      addTask: (task) =>
        setTasks((prev) => [
          {
            id: crypto.randomUUID(),
            completed: false,
            createdAt: Date.now(),
            ...task,
          },
          ...prev,
        ]),
      updateTask: (id, patch) =>
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t))),
      deleteTask: (id) => setTasks((prev) => prev.filter((t) => t.id !== id)),
      toggleComplete: (id) =>
        setTasks((prev) =>
          prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
        ),
    }),
    [tasks]
  )

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used within TaskProvider')
  return ctx
}

export { PRIORITIES }
