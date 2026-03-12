import { useState } from 'react'
import { Heart, Eye, ShoppingCart } from 'lucide-react'
import { RatingStars } from '../ui/RatingStars'
import { Badge } from '../ui/Badge'
import { Price } from '../ui/Price'
import { useWishlist } from '../../hooks/useWishlist'
import { useCart } from '../../hooks/useCart'

export const ProductCard = ({ product, onQuickView, showWishlist = true }) => {
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const [isHovered, setIsHovered] = useState(false)

  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product, 1)
  }

  const handleToggleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
  }

  return (
    <div className="card rounded-lg overflow-hidden h-full transition-all duration-200 hover:shadow-lg">
      <div
        className="relative bg-slate-100 dark:bg-slate-800 overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-56 object-cover transition-transform duration-300"
          style={{
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />

        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge
              variant={product.badge === 'Sale' ? 'danger' : 'success'}
              size="sm"
            >
              {product.badge}
            </Badge>
          </div>
        )}

        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center gap-3 animate-fade-in">
            <button
              onClick={() => onQuickView(product)}
              className="btn-primary rounded-full p-3 flex items-center gap-2"
              aria-label="Quick view"
            >
              <Eye size={18} />
            </button>
            <button
              onClick={handleAddToCart}
              className="btn-primary rounded-full p-3 flex items-center gap-2"
              aria-label="Add to cart"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        )}

        {showWishlist && (
          <button
            onClick={handleToggleWishlist}
            className="absolute top-3 right-3 p-2 bg-white dark:bg-slate-900 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={20}
              className={inWishlist ? 'fill-red-500 text-red-500' : 'text-slate-600'}
            />
          </button>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">
          {product.specifications?.brand}
        </p>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-2 line-clamp-2 hover:text-primary-600 transition-colors cursor-pointer">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <RatingStars rating={Math.round(product.rating)} size="sm" />
          <span className="text-xs text-slate-600 dark:text-slate-400">
            ({product.reviewCount})
          </span>
        </div>

        <Price price={product.price} originalPrice={product.originalPrice} />

        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-xs text-amber-600 dark:text-amber-400 mt-2 font-medium">
            Only {product.stock} left!
          </p>
        )}

        {product.stock === 0 && (
          <p className="text-xs text-red-600 dark:text-red-400 mt-2 font-medium">
            Out of stock
          </p>
        )}
      </div>
    </div>
  )
}
