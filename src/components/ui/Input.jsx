export function Input({
  label,
  hint,
  error,
  id,
  className = '',
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[12px] font-bold text-brand-text">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        className="h-10 w-full rounded-brand-sm border border-brand-border bg-white px-3 text-[13px] text-brand-text placeholder:text-slate-400 outline-none focus:border-brand-primary"
        {...props}
      />
      {(error || hint) && (
        <p className={`mt-1.5 text-[11px] ${error ? 'text-red-600' : 'text-brand-secondary'}`}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
