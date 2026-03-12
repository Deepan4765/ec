import { useState } from 'react'
import { Modal } from '../ui/Modal'
import { RatingStars } from '../ui/RatingStars'
import { Price } from '../ui/Price'
import { QuantityStepper } from '../ui/QuantityStepper'
import { useCart } from '../../hooks/useCart'
import { useWishlist } from '../../hooks/useWishlist'
import { Heart, ShoppingCart } from 'lucide-react'

export const QuickViewModal = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  const handleAddToCart = () => {
    addToCart(product, quantity)
    onClose()
  }

  if (!product) return null

  const inWishlist = isInWishlist(product.id)

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={product.name} size="lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image */}
        <div className="bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden h-96">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
            {product.specifications?.brand}
          </p>

          <div className="flex items-center gap-2 mb-4">
            <RatingStars rating={Math.round(product.rating)} size="md" />
            <span className="text-sm text-slate-600 dark:text-slate-400">
              ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="mb-4">
            <Price price={product.price} originalPrice={product.originalPrice} size="lg" />
          </div>

          <p className="text-slate-700 dark:text-slate-300 text-sm mb-6">
            {product.description}
          </p>

          {product.stock > 0 ? (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                  Quantity
                </label>
                <QuantityStepper
                  value={quantity}
                  onChange={setQuantity}
                  max={product.stock}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className="btn-secondary p-3 flex items-center justify-center"
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart
                    size={20}
                    className={inWishlist ? 'fill-red-500 text-red-500' : ''}
                  />
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-4 bg-red-50 dark:bg-red-900 rounded-lg text-red-600 dark:text-red-100 font-medium">
              Out of Stock
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
