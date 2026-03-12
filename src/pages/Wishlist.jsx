import { Link } from 'react-router-dom'
import { ProductCard } from '../components/product/ProductCard'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { EmptyState } from '../components/ui/EmptyState'
import { useWishlist } from '../hooks/useWishlist'
import { useCart } from '../hooks/useCart'
import { Heart, ShoppingBag } from 'lucide-react'
import { useState } from 'react'

export const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const [selectedProduct, setSelectedProduct] = useState(null)

  const handleMoveToCart = (product) => {
    addToCart(product, 1)
    removeFromWishlist(product.id)
  }

  if (wishlist.length === 0) {
    return (
      <div className="container-custom py-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save your favorite products to your wishlist for later!"
          action={
            <Link to="/category" className="btn-primary">
              Explore Products
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="container-custom py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
        My Wishlist
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">
        {wishlist.length} item{wishlist.length !== 1 ? 's' : ''}
      </p>

      <div className="grid-responsive">
        {wishlist.map((product) => (
          <div key={product.id} className="relative">
            <ProductCard
              product={product}
              onQuickView={setSelectedProduct}
              showWishlist={true}
            />
            <button
              onClick={() => handleMoveToCart(product)}
              className="absolute bottom-4 left-4 right-4 btn-primary flex items-center justify-center gap-2"
              aria-label="Move to cart"
            >
              <ShoppingBag size={18} />
              Move to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
