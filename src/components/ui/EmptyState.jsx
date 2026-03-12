import { ShoppingCart } from 'lucide-react'

export const EmptyState = ({ icon: Icon, title, description, action = null }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {Icon && <Icon className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />}
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-center mb-6">{description}</p>
      {action && action}
    </div>
  )
}
