export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <rect width="30" height="30" rx="9" fill="url(#tf-grad)" />
        <path
          d="M9 15.5L13 19.5L21 10.5"
          stroke="#0d0f16"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="tf-grad" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f4b860" />
            <stop offset="0.55" stopColor="#7c65ff" />
            <stop offset="1" stopColor="#5fe3c0" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
        TaskFlow
      </span>
    </div>
  )
}
