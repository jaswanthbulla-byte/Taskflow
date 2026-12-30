import { motion } from 'framer-motion'
import { Calendar, Check, Pencil, Trash2 } from 'lucide-react'
import { formatDueDate, isOverdue, isDueSoon } from '../lib/dateUtils'

const PRIORITY_STYLES = {
  high: 'bg-coral-500/15 text-coral-500 dark:text-coral-400',
  medium: 'bg-amber-400/15 text-amber-500 dark:text-amber-400',
  low: 'bg-mint-400/15 text-mint-500 dark:text-mint-400',
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task)
  const dueSoon = isDueSoon(task)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -30, transition: { duration: 0.2 } }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className={`glass group relative rounded-2xl p-5 shadow-glow transition-shadow ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-3.5">
        <button
          onClick={() => onToggle(task.id)}
          aria-label="Toggle complete"
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
            task.completed
              ? 'border-mint-400 bg-mint-400 text-ink-950'
              : 'border-slate-400/50 dark:border-slate-500/50 hover:border-mint-400'
          }`}
        >
          {task.completed && <Check size={14} strokeWidth={3} />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-medium text-slate-900 dark:text-white leading-snug ${
                task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
              }`}
            >
              {task.title}
            </h3>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${PRIORITY_STYLES[task.priority]}`}
            >
              {task.priority}
            </span>
          </div>

          {task.notes && (
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
              {task.notes}
            </p>
          )}

          <div className="mt-3 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                overdue
                  ? 'text-coral-500 dark:text-coral-400'
                  : dueSoon
                  ? 'text-amber-500 dark:text-amber-400'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              <Calendar size={13} />
              {formatDueDate(task.dueDate)}
            </span>

            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
              <button
                onClick={() => onEdit(task)}
                aria-label="Edit task"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-500/10 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-coral-500/10 hover:text-coral-500 dark:hover:text-coral-400 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
