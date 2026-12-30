import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail, User, UserPlus } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Signup() {
  const { signup } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password) {
      setError('Fill in every field to create your account.')
      return
    }
    if (form.password.length < 6) {
      setError('Choose a password with at least 6 characters.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      try {
        const session = signup(form)
        notify(`Account created — welcome, ${session.name.split(' ')[0]}.`, 'success')
        navigate('/dashboard')
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }, 500)
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up TaskFlow in under a minute — no credit card, no clutter."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-violet-500 dark:text-violet-400 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Full name
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Priya Nakamura"
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 py-2.75 pl-10 pr-4 text-sm outline-none transition-all focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Email
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="priya@example.com"
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 py-2.75 pl-10 pr-4 text-sm outline-none transition-all focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/20"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Password
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/5 py-2.75 pl-10 pr-11 text-sm outline-none transition-all focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg bg-coral-500/10 px-3 py-2 text-sm text-coral-500 dark:text-coral-400"
          >
            {error}
          </motion.p>
        )}

        <motion.button
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 py-3 text-sm font-semibold text-ink-950 shadow-glow-amber transition-opacity disabled:opacity-60"
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
          ) : (
            <>
              <UserPlus size={16} /> Create account
            </>
          )}
        </motion.button>
      </form>
    </AuthLayout>
  )
}
