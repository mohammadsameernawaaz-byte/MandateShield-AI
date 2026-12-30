const variants = {
  primary: 'bg-brand-primary text-white hover:bg-[#1B3A61] border border-brand-primary',
  secondary: 'bg-white text-brand-text border border-brand-border hover:bg-slate-50',
  ghost: 'bg-transparent text-brand-secondary border border-transparent hover:bg-slate-100',
  danger: 'bg-red-600 text-white border border-red-600 hover:bg-red-700',
}

const sizes = {
  sm: 'h-8 px-3 text-[12px]',
  md: 'h-10 px-4 text-[13px]',
  lg: 'h-11 px-5 text-[14px]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-brand-sm font-bold transition-colors disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
