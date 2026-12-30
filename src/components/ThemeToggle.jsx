import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="relative flex h-9 w-16 items-center rounded-full border border-white/10 bg-black/20 dark:bg-white/5 px-1 transition-colors"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-violet-500 shadow-glow-amber"
        style={{ marginLeft: isDark ? 'auto' : 0 }}
      >
        {isDark ? <Moon size={14} className="text-ink-950" /> : <Sun size={14} className="text-ink-950" />}
      </motion.div>
    </button>
  )
}
