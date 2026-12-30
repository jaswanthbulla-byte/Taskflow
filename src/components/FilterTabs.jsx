export default function FilterTabs({ value, onChange, counts }) {
  const OPTIONS = [
    { key: 'all', label: 'All', count: counts.all },
    { key: 'pending', label: 'Pending', count: counts.pending },
    { key: 'completed', label: 'Completed', count: counts.completed },
  ]

  return (
    <div className="inline-flex items-center gap-1 rounded-full glass p-1">
      {OPTIONS.map((opt) => (
        <button
          key={opt.key}
          onClick={() => onChange(opt.key)}
          className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            value === opt.key
              ? 'bg-gradient-to-r from-violet-500 to-amber-400 text-ink-950'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {opt.label}
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] ${
              value === opt.key ? 'bg-ink-950/15' : 'bg-black/5 dark:bg-white/10'
            }`}
          >
            {opt.count}
          </span>
        </button>
      ))}
    </div>
  )
}
