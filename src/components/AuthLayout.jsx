import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import BackgroundMesh from './BackgroundMesh'
import ThemeToggle from './ThemeToggle'
import { CheckCircle2 } from 'lucide-react'

const HIGHLIGHTS = [
  'Plan your week in minutes, not meetings',
  'Never miss a deadline with due-date tracking',
  'Filter, search, and sort without breaking flow',
]

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-screen font-body text-slate-900 dark:text-slate-100">
      <BackgroundMesh />

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col lg:flex-row lg:items-center lg:gap-14 px-6 py-10 lg:px-10">
        <div className="hidden lg:flex flex-1 flex-col justify-center pr-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Logo />
            <h1 className="font-display mt-10 text-4xl font-bold leading-[1.1] text-slate-900 dark:text-white">
              Every task,
              <br />
              <span className="text-gradient">exactly where it belongs.</span>
            </h1>
            <p className="mt-5 max-w-md text-slate-500 dark:text-slate-400">
              TaskFlow keeps your day organized with a calm, focused workspace —
              built for people who'd rather finish things than manage lists.
            </p>

            <ul className="mt-9 space-y-3.5">
              {HIGHLIGHTS.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint-400/15 text-mint-500 dark:text-mint-400">
                    <CheckCircle2 size={14} />
                  </span>
                  {h}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full lg:max-w-md"
        >
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Link to="/">
              <Logo />
            </Link>
            <ThemeToggle />
          </div>

          <div className="glass rounded-3xl p-7 sm:p-9 shadow-glow">
            <div className="hidden lg:flex justify-end -mt-2 -mr-1 mb-2">
              <ThemeToggle />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>

            <div className="mt-7">{children}</div>
          </div>

          {footer && <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">{footer}</p>}
        </motion.div>
      </div>
    </div>
  )
}
