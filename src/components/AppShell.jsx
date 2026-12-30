import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutGrid,
  ListChecks,
  LogOut,
  Menu,
  Search,
  Settings,
  X,
} from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import BackgroundMesh from './BackgroundMesh'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/tasks', label: 'Task Manager', icon: ListChecks },
]

function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function AppShell({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    notify('Signed out. See you soon.', 'info')
    navigate('/login')
  }

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="px-6 pt-7 pb-6">
        <Logo />
      </div>

      <nav className="flex-1 px-4 space-y-1.5">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-violet-500/20 to-amber-400/10 text-slate-900 dark:text-white shadow-glow'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-black/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? 'text-violet-400' : ''} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 pb-6 space-y-3">
        <div className="glass-light dark:glass rounded-2xl p-3.5 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-mint-400 font-display text-sm font-bold text-ink-950">
            {initials(user?.name || 'You')}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">
              {user?.name}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-coral-500 dark:text-coral-400 hover:bg-coral-500/10 transition-colors"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="relative min-h-screen font-body text-slate-900 dark:text-slate-100">
      <BackgroundMesh />

      <div className="lg:flex">
        <aside className="hidden lg:block lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-r border-black/5 dark:border-white/5 glass-light dark:glass">
          {SidebarContent}
        </aside>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              />
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                className="fixed inset-y-0 left-0 z-50 w-72 glass-light dark:glass lg:hidden"
              >
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute right-4 top-6 text-slate-500 dark:text-slate-400"
                >
                  <X size={20} />
                </button>
                {SidebarContent}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <div className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-black/5 dark:border-white/5 glass-light dark:glass px-5 py-4 lg:px-8">
            <button
              onClick={() => setMobileOpen(true)}
              className="text-slate-600 dark:text-slate-300 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="relative flex-1 max-w-md">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                disabled
                placeholder="Search across TaskFlow…"
                className="w-full rounded-full border border-black/5 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 py-2.5 pl-10 pr-4 text-sm text-slate-500 dark:text-slate-400 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="ml-auto flex items-center gap-3">
              <ThemeToggle />
              <button className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-black/5 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Settings size={17} />
              </button>
            </div>
          </header>

          <main className="px-5 py-7 lg:px-8 lg:py-9">{children}</main>
        </div>
      </div>
    </div>
  )
}
