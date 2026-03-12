import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export const Accordion = ({ items }) => {
  const [openItem, setOpenItem] = useState(null)

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.id} className="border border-slate-200 dark:border-slate-700 rounded-lg">
          <button
            onClick={() => setOpenItem(openItem === item.id ? null : item.id)}
            className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left"
            aria-expanded={openItem === item.id}
          >
            <span className="font-medium">{item.title}</span>
            <ChevronDown
              size={20}
              className={`transition-transform duration-200 ${
                openItem === item.id ? 'transform rotate-180' : ''
              }`}
            />
          </button>
          {openItem === item.id && (
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
