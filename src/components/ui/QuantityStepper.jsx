import { Plus, Minus, ShoppingCart } from 'lucide-react'

export const QuantityStepper = ({ value, onChange, max = 100, min = 1 }) => {
  const handleDecrease = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const handleIncrease = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  const handleInputChange = (e) => {
    const newValue = parseInt(e.target.value) || 1
    if (newValue >= min && newValue <= max) {
      onChange(newValue)
    }
  }

  return (
    <div className="flex items-center gap-2 border border-slate-300 dark:border-slate-600 rounded-lg w-fit">
      <button
        onClick={handleDecrease}
        disabled={value <= min}
        className="p-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus size={18} />
      </button>
      <input
        type="number"
        value={value}
        onChange={handleInputChange}
        min={min}
        max={max}
        className="w-12 text-center py-1 text-slate-900 dark:text-slate-100 bg-transparent border-none focus:outline-none"
        aria-label="Quantity"
      />
      <button
        onClick={handleIncrease}
        disabled={value >= max}
        className="p-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Increase quantity"
      >
        <Plus size={18} />
      </button>
    </div>
  )
}
