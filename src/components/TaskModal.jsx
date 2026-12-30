import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Flag, Text, X } from 'lucide-react'

const PRIORITIES = [
  { value: 'low', label: 'Low', dot: 'bg-mint-400' },
  { value: 'medium', label: 'Medium', dot: 'bg-amber-400' },
  { value: 'high', label: 'High', dot: 'bg-coral-400' },
]

const EMPTY = { title: '', notes: '', dueDate: '', priority: 'medium' }

export default function TaskModal({ open, onClose, onSubmit, initialTask }) {
  const [form, setForm] = useState(EMPTY)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm(
        initialTask
          ? {
              title: initialTask.title,
              notes: initialTask.notes || '',
              dueDate: initialTask.dueDate || '',
              priority: initialTask.priority,
            }
          : EMPTY
      )
      setError('')
    }
  }, [open, initialTask])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Give the task a title.')
      return
    }
    onSubmit(form)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-md rounded-3xl p-6 sm:p-7 shadow-glow"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {initialTask ? 'Edit task' : 'New task'}
              </h2>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-slate-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Title
                </label>
                <input
                  autoFocus
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Draft the sprint retro notes"
                  className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-2.75 text-sm outline-none transition-all focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <Text size={12} /> Notes
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional details…"
                  rows={2}
                  className="w-full resize-none rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-2.75 text-sm outline-none transition-all focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <CalendarDays size={12} /> Due date
                  </label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                    className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 px-3.5 py-2.75 text-sm outline-none transition-all focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <Flag size={12} /> Priority
                  </label>
                  <div className="flex items-center gap-1.5 rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 p-1">
                    {PRIORITIES.map((p) => (
                      <button
                        type="button"
                        key={p.value}
                        onClick={() => setForm({ ...form, priority: p.value })}
                        className={`flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                          form.priority === p.value
                            ? 'bg-black/10 dark:bg-white/10 text-slate-900 dark:text-white'
                            : 'text-slate-400'
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${p.dot}`} />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {error && <p className="text-sm text-coral-500 dark:text-coral-400">{error}</p>}

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-xl border border-black/10 dark:border-white/10 py-2.75 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-violet-500 to-amber-400 py-2.75 text-sm font-semibold text-ink-950 shadow-glow-violet"
                >
                  {initialTask ? 'Save changes' : 'Add task'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
