import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { getCategories } from '../../services/categories'

export const MegaMenu = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [openCategory, setOpenCategory] = useState(null)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories()
        setCategories(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (loading) {
    return <div className="animate-pulse h-12 bg-slate-200 dark:bg-slate-800" />
  }

  return (
    <nav className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700" role="navigation">
      <div className="container-custom py-3">
        <div className="flex gap-1 overflow-x-auto">
          {categories.map((category) => (
            <div key={category.id} className="group relative">
              <Link
                to={`/category/${category.slug}`}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                {category.name}
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </Link>

              {/* Dropdown */}
              <div className="absolute top-full left-0 invisible group-hover:visible bg-white dark:bg-slate-900 shadow-lg rounded-lg py-2 min-w-48 z-20 transition-all duration-200 animate-fade-in">
                <Link
                  to={`/category/${category.slug}`}
                  className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                >
                  View All {category.name}
                </Link>
                <div className="border-t border-slate-200 dark:border-slate-700 my-1" />
                <Link
                  to={`/category/${category.slug}?sort=newest`}
                  className="block px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  New Arrivals
                </Link>
                <Link
                  to={`/category/${category.slug}?sort=popular`}
                  className="block px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  Popular
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
