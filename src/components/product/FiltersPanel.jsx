import { useState, useEffect } from 'react'
import { Sliders } from 'lucide-react'
import { Accordion } from '../ui/Accordion'

export const FiltersPanel = ({
  onFilterChange,
  maxPrice = 1000,
  brands = [],
  categories = [],
}) => {
  const [filters, setFilters] = useState({
    priceRange: [0, maxPrice],
    selectedBrands: [],
    selectedCategories: [],
    minRating: 0,
  })

  const handlePriceChange = (e, type) => {
    const value = parseInt(e.target.value)
    const newRange = [...filters.priceRange]
    if (type === 'min') {
      newRange[0] = Math.min(value, newRange[1])
    } else {
      newRange[1] = Math.max(value, newRange[0])
    }
    setFilters({ ...filters, priceRange: newRange })
    onFilterChange('priceRange', newRange)
  }

  const handleBrandToggle = (brand) => {
    const newBrands = filters.selectedBrands.includes(brand)
      ? filters.selectedBrands.filter((b) => b !== brand)
      : [...filters.selectedBrands, brand]
    setFilters({ ...filters, selectedBrands: newBrands })
    onFilterChange('brands', newBrands)
  }

  const handleRatingChange = (rating) => {
    setFilters({ ...filters, minRating: rating })
    onFilterChange('minRating', rating)
  }

  const handleClearFilters = () => {
    setFilters({
      priceRange: [0, maxPrice],
      selectedBrands: [],
      selectedCategories: [],
      minRating: 0,
    })
    onFilterChange('clear', true)
  }

  const filterItems = [
    {
      id: 'price',
      title: 'Price Range',
      content: (
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-white">
              Min: ${filters.priceRange[0]}
            </label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(e, 'min')}
              className="w-full"
              aria-label="Minimum price"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-white">
              Max: ${filters.priceRange[1]}
            </label>
            <input
              type="range"
              min="0"
              max={maxPrice}
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(e, 'max')}
              className="w-full"
              aria-label="Maximum price"
            />
          </div>
        </div>
      ),
    },
    {
      id: 'rating',
      title: 'Rating',
      content: (
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === rating}
                onChange={() => handleRatingChange(rating)}
                className="w-4 h-4 text-primary-600"
                aria-label={`${rating} stars and up`}
              />
              <span className="text-sm">
                {'⭐'.repeat(rating)}
                {' and up'}
              </span>
            </label>
          ))}
        </div>
      ),
    },
    brands.length > 0 && {
      id: 'brands',
      title: 'Brand',
      content: (
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.selectedBrands.includes(brand)}
                onChange={() => handleBrandToggle(brand)}
                className="w-4 h-4 text-primary-600 rounded"
                aria-label={`Filter by brand ${brand}`}
              />
              <span className="text-sm">{brand}</span>
            </label>
          ))}
        </div>
      ),
    },
  ].filter(Boolean)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sliders size={18} />
          Filters
        </h3>
        <button
          onClick={handleClearFilters}
          className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
          aria-label="Clear all filters"
        >
          Clear All
        </button>
      </div>

      <Accordion items={filterItems} />
    </div>
  )
}
