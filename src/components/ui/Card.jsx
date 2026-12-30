export function Card({ children, className = '', as: Component = 'section', ...props }) {
  return (
    <Component
      className={`rounded-brand-md border border-brand-border bg-white ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
