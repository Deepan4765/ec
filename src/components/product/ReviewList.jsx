import { useState, useEffect } from 'react'
import { getReviewsByProductId } from '../../services/reviews'
import { RatingStars } from '../ui/RatingStars'
import { Skeleton } from '../ui/Skeleton'

export const ReviewList = ({ productId }) => {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true)
      try {
        const data = await getReviewsByProductId(productId)
        setReviews(data)
      } catch (error) {
        console.error('Error fetching reviews:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [productId])

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card p-4">
            <Skeleton width="w-32" height="h-4" className="mb-2" />
            <Skeleton width="full" height="h-12" />
          </div>
        ))}
      </div>
    )
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500 dark:text-slate-400">
        No reviews yet. Be the first to review this product!
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="card p-4 border border-slate-200 dark:border-slate-700">
          <div className="flex items-start justify-between mb-2">
            <div>
              <RatingStars rating={review.rating} size="sm" />
              <p className="font-semibold text-slate-900 dark:text-white mt-1">
                {review.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                by {review.author} • {review.date}
                {review.verified && (
                  <span className="ml-2 inline-block px-2 py-0.5 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-100 rounded text-xs">
                    Verified Purchase
                  </span>
                )}
              </p>
            </div>
          </div>
          <p className="text-slate-700 dark:text-slate-300 text-sm mb-3">{review.content}</p>
          <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <button className="hover:text-primary-600 transition-colors">
              👍 Helpful ({review.helpful})
            </button>
            <button className="hover:text-primary-600 transition-colors">Report</button>
          </div>
        </div>
      ))}
    </div>
  )
}
