import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CalendarClock, LayoutGrid, Search as SearchIcon } from 'lucide-react'
import Logo from '../components/Logo'
import BackgroundMesh from '../components/BackgroundMesh'
import ThemeToggle from '../components/ThemeToggle'

const FEATURES = [
  {
    icon: LayoutGrid,
    title: 'A dashboard that actually helps',
    body: 'Live stats, recent activity, and your day at a glance — no digging required.',
  },
  {
    icon: CalendarClock,
    title: 'Due dates that keep you honest',
    body: 'Overdue work surfaces itself. Nothing quietly slips through the cracks.',
  },
  {
    icon: SearchIcon,
    title: 'Filter and search in an instant',
    body: 'Slice by status or search by title — your list, exactly how you need it.',
  },
]

export default function Landing() {
  return (
    <div className="relative min-h-screen font-body text-slate-900 dark:text-slate-100">
      <BackgroundMesh />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 lg:px-10">
        <Logo />
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            to="/login"
            className="hidden sm:inline-block rounded-full px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="rounded-full bg-gradient-to-r from-violet-500 to-amber-400 px-4 py-2 text-sm font-semibold text-ink-950 shadow-glow-violet"
          >
            Get started
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-14 pb-24 lg:px-10 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-semibold text-violet-500 dark:text-violet-300">
            Built for focused teams and solo doers
          </span>
          <h1 className="font-display mt-6 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
            Plan the day.
            <br />
            <span className="text-gradient">Finish what matters.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-slate-500 dark:text-slate-400">
            TaskFlow is a calm, fast workspace for tracking tasks — from the first
            idea to the last checkbox — without the busywork of "real" project
            management tools.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/signup"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-400 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-violet transition-transform hover:scale-[1.03]"
            >
              Create your workspace
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/login"
              className="rounded-full glass px-6 py-3.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-transform hover:scale-[1.03]"
            >
              I already have an account
            </Link>
          </div>
        </motion.div>

        <div className="mt-20 grid gap-5 sm:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
              className="glass rounded-3xl p-6 shadow-glow"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-amber-400/20 text-violet-500 dark:text-violet-300">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{body}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  )
}
