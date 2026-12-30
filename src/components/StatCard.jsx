import { motion } from 'framer-motion'

export default function StatCard({ icon: Icon, label, value, accent, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="glass relative overflow-hidden rounded-2xl p-5 shadow-glow"
    >
      <div
        className={`absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl opacity-40 ${accent.glow}`}
      />
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${accent.bg} ${accent.text}`}>
        <Icon size={18} />
      </div>
      <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
    </motion.div>
  )
}
