import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  AlarmClock,
  CheckCircle2,
  CircleDashed,
  ListTodo,
  Plus,
} from 'lucide-react'
import StatCard from '../components/StatCard'
import TaskCard from '../components/TaskCard'
import TaskModal from '../components/TaskModal'
import { useAuth } from '../context/AuthContext'
import { useTasks } from '../context/TaskContext'
import { useToast } from '../context/ToastContext'
import { isOverdue } from '../lib/dateUtils'

export default function Dashboard() {
  const { user } = useAuth()
  const { tasks, addTask, deleteTask, toggleComplete } = useTasks()
  const { notify } = useToast()
  const navigate = useNavigate()
  const [modalOpen, setModalOpen] = useState(false)

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length
    const pending = tasks.length - completed
    const overdue = tasks.filter(isOverdue).length
    return { total: tasks.length, completed, pending, overdue }
  }, [tasks])

  const recent = useMemo(
    () => [...tasks].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5),
    [tasks]
  )

  const firstName = user?.name?.split(' ')[0] || 'there'
  const greeting = useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }, [])

  const handleAdd = (form) => {
    addTask(form)
    setModalOpen(false)
    notify('Task added to your list.', 'success')
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {greeting}, {firstName}
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-slate-900 dark:text-white">
            Here's your day at a glance
          </h1>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-amber-400 px-5 py-2.75 text-sm font-semibold text-ink-950 shadow-glow-violet"
        >
          <Plus size={16} /> Add task
        </motion.button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard
          icon={ListTodo}
          label="Total tasks"
          value={stats.total}
          delay={0}
          accent={{ bg: 'bg-violet-500/15', text: 'text-violet-500 dark:text-violet-300', glow: 'bg-violet-500' }}
        />
        <StatCard
          icon={CircleDashed}
          label="Pending"
          value={stats.pending}
          delay={0.05}
          accent={{ bg: 'bg-amber-400/15', text: 'text-amber-500 dark:text-amber-400', glow: 'bg-amber-400' }}
        />
        <StatCard
          icon={CheckCircle2}
          label="Completed"
          value={stats.completed}
          delay={0.1}
          accent={{ bg: 'bg-mint-400/15', text: 'text-mint-500 dark:text-mint-400', glow: 'bg-mint-400' }}
        />
        <StatCard
          icon={AlarmClock}
          label="Overdue"
          value={stats.overdue}
          delay={0.15}
          accent={{ bg: 'bg-coral-500/15', text: 'text-coral-500 dark:text-coral-400', glow: 'bg-coral-500' }}
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Recent tasks
            </h2>
            <button
              onClick={() => navigate('/tasks')}
              className="text-sm font-semibold text-violet-500 dark:text-violet-400 hover:underline"
            >
              View all
            </button>
          </div>

          {recent.length === 0 ? (
            <div className="glass rounded-3xl p-10 text-center shadow-glow">
              <p className="text-slate-500 dark:text-slate-400">
                Nothing here yet — add your first task to get moving.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recent.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleComplete}
                  onEdit={() => navigate('/tasks')}
                  onDelete={(id) => {
                    deleteTask(id)
                    notify('Task deleted.', 'info')
                  }}
                />
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass rounded-3xl p-6 shadow-glow h-fit"
        >
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Your profile
          </h2>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-mint-400 font-display text-lg font-bold text-ink-950">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-black/5 dark:border-white/5 pt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Completion rate</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {stats.total ? Math.round((stats.completed / stats.total) * 100) : 0}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${stats.total ? (stats.completed / stats.total) * 100 : 0}%`,
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-mint-400 to-violet-500"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <TaskModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleAdd} />
    </div>
  )
}
