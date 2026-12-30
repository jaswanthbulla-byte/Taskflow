import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import TaskCard from '../components/TaskCard'
import TaskModal from '../components/TaskModal'
import FilterTabs from '../components/FilterTabs'
import { useTasks } from '../context/TaskContext'
import { useToast } from '../context/ToastContext'

const SORTS = [
  { key: 'created', label: 'Newest first' },
  { key: 'due', label: 'Due date' },
  { key: 'priority', label: 'Priority' },
]

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

export default function TaskManager() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks()
  const { notify } = useToast()

  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('created')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const counts = useMemo(
    () => ({
      all: tasks.length,
      pending: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks]
  )

  const visibleTasks = useMemo(() => {
    let list = tasks
    if (filter === 'pending') list = list.filter((t) => !t.completed)
    if (filter === 'completed') list = list.filter((t) => t.completed)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (t) => t.title.toLowerCase().includes(q) || t.notes?.toLowerCase().includes(q)
      )
    }
    const sorted = [...list]
    if (sort === 'created') sorted.sort((a, b) => b.createdAt - a.createdAt)
    if (sort === 'due')
      sorted.sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'))
    if (sort === 'priority')
      sorted.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority])
    return sorted
  }, [tasks, filter, query, sort])

  const openCreate = () => {
    setEditingTask(null)
    setModalOpen(true)
  }
  const openEdit = (task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const handleSubmit = (form) => {
    if (editingTask) {
      updateTask(editingTask.id, form)
      notify('Task updated.', 'success')
    } else {
      addTask(form)
      notify('Task added to your list.', 'success')
    }
    setModalOpen(false)
  }

  const handleDelete = (id) => {
    deleteTask(id)
    notify('Task deleted.', 'info')
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Task Manager
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {counts.pending} pending · {counts.completed} completed
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={openCreate}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-amber-400 px-5 py-2.75 text-sm font-semibold text-ink-950 shadow-glow-violet"
        >
          <Plus size={16} /> New task
        </motion.button>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterTabs value={filter} onChange={setFilter} counts={counts} />

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tasks…"
              className="w-full rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 py-2.5 pl-10 pr-4 text-sm outline-none transition-all focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20 sm:w-56"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal
              size={14}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 py-2.5 pl-9 pr-8 text-sm outline-none transition-all focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleComplete}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          ))}
        </AnimatePresence>
      </div>

      {visibleTasks.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass mt-6 rounded-3xl p-12 text-center shadow-glow"
        >
          <p className="font-display text-lg font-semibold text-slate-700 dark:text-slate-200">
            {query ? 'No tasks match your search.' : 'Nothing to show here.'}
          </p>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            {query ? 'Try a different keyword.' : 'Add a task or switch filters to see more.'}
          </p>
        </motion.div>
      )}

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialTask={editingTask}
      />
    </div>
  )
}
