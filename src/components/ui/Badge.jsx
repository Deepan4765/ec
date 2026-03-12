export const Badge = ({ children, variant = 'primary', size = 'sm' }) => {
  const baseClass = 'inline-flex items-center font-semibold rounded-full'
  const sizeClass =
    size === 'lg' ? 'px-4 py-2 text-sm' : size === 'md' ? 'px-3 py-1.5 text-xs' : 'px-2 py-1 text-xs'

  const variantClass = {
    primary: 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-100',
    secondary: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-100',
    success: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-100',
    danger: 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-100',
    accent: 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-100',
  }[variant]

  return <span className={`${baseClass} ${sizeClass} ${variantClass}`}>{children}</span>
}
