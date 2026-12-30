const variants = {
  neutral: 'bg-slate-100 text-brand-secondary',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  danger: 'bg-red-50 text-red-700',
  info: 'bg-blue-50 text-blue-700',
}

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span className={`inline-flex h-6 items-center rounded-full px-2.5 text-[10px] font-bold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
