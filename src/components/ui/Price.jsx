export const Price = ({ price, originalPrice, size = 'sm', showDiscount = true }) => {
  const sizeClass = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  }[size]

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0

  return (
    <div className="flex items-baseline gap-2">
      <span className={`${sizeClass} font-bold text-slate-900 dark:text-white`}>
        ${price.toFixed(2)}
      </span>
      {originalPrice && (
        <>
          <span className={`${sizeClass} line-through text-slate-500 dark:text-slate-400`}>
            ${originalPrice.toFixed(2)}
          </span>
          {showDiscount && discount > 0 && (
            <span className="text-sm font-bold text-green-600 dark:text-green-400">
              -{discount}%
            </span>
          )}
        </>
      )}
    </div>
  )
}
