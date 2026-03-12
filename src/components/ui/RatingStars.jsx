import { Star } from 'lucide-react'

export const RatingStars = ({ rating, size = 'sm', interactive = false, onRate = () => {} }) => {
  const sizeClass =
    size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4'

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => interactive && onRate(star)}
          disabled={!interactive}
          className={`${sizeClass} ${
            star <= rating ? 'text-accent-500' : 'text-slate-300 dark:text-slate-600'
          } transition-colors duration-200 ${
            interactive ? 'cursor-pointer hover:text-accent-400' : ''
          }`}
          aria-label={`Rate ${star} stars`}
        >
          <Star fill="currentColor" />
        </button>
      ))}
    </div>
  )
}
