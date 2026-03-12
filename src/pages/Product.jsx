import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, Share2, Truck, Shield } from 'lucide-react'
import { ProductGallery } from '../components/product/ProductGallery'
import { ReviewList } from '../components/product/ReviewList'
import { RatingStars } from '../components/ui/RatingStars'
import { Badge } from '../components/ui/Badge'
import { Price } from '../components/ui/Price'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Tabs } from '../components/ui/Tabs'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { Skeleton } from '../components/ui/Skeleton'
import { ProductCard } from '../components/product/ProductCard'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { getProductById, getRelatedProducts } from '../services/products'

export const Product = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('description')
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      try {
        const data = await getProductById(id)
        setProduct(data)
        const related = await getRelatedProducts(parseInt(id))
        setRelatedProducts(related)
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton width="full" height="h-96" />
          <div>
            <Skeleton width="w-3/4" height="h-8" className="mb-4" />
            <Skeleton width="w-1/2" height="h-6" className="mb-6" />
            <Skeleton width="full" height="h-20" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-custom py-8 text-center">
        <p className="text-slate-600 dark:text-slate-400">Product not found</p>
        <Link to="/category" className="btn-primary inline-block mt-4">
          Back to Products
        </Link>
      </div>
    )
  }

  const inWishlist = isInWishlist(product.id)

  const tabs = [
    {
      id: 'description',
      label: 'Description',
      content: (
        <div className="prose dark:prose-invert max-w-none">
          <p>{product.description}</p>
        </div>
      ),
    },
    {
      id: 'specifications',
      label: 'Specifications',
      content: (
        <table className="w-full text-sm">
          <tbody>
            {Object.entries(product.specifications || {}).map(([key, value]) => (
              <tr key={key} className="border-b border-slate-200 dark:border-slate-700">
                <td className="py-3 font-medium text-slate-900 dark:text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </td>
                <td className="py-3 text-slate-600 dark:text-slate-400">
                  {Array.isArray(value) ? value.join(', ') : String(value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    {
      id: 'reviews',
      label: `Reviews (${product.reviewCount})`,
      content: <ReviewList productId={product.id} />,
    },
  ]

  return (
    <>
      <div className="container-custom py-6">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/category' },
            { label: product.name },
          ]}
        />
      </div>

      <div className="container-custom pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Gallery */}
          <ProductGallery images={product.images} productName={product.name} />

          {/* Info */}
          <div>
            {product.badge && (
              <Badge variant={product.badge === 'Sale' ? 'danger' : 'success'} className="mb-3">
                {product.badge}
              </Badge>
            )}

            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <RatingStars rating={Math.round(product.rating)} size="md" />
              <span className="text-slate-600 dark:text-slate-400">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="mb-6">
              <Price price={product.price} originalPrice={product.originalPrice} size="lg" />
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <Truck size={20} className="text-primary-600" />
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <Shield size={20} className="text-primary-600" />
                <span>2-year warranty included</span>
              </div>
            </div>

            {product.stock > 0 ? (
              <>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                    Quantity
                  </label>
                  <QuantityStepper
                    value={quantity}
                    onChange={setQuantity}
                    max={product.stock}
                  />
                </div>

                <div className="flex gap-3 mb-6">
                  <button
                    onClick={() => addToCart(product, quantity)}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="btn-secondary p-3 flex items-center justify-center"
                    aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart
                      size={22}
                      className={inWishlist ? 'fill-red-500 text-red-500' : ''}
                    />
                  </button>
                  <button
                    className="btn-secondary p-3 flex items-center justify-center"
                    aria-label="Share product"
                  >
                    <Share2 size={22} />
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4 bg-red-50 dark:bg-red-900 rounded-lg text-red-600 dark:text-red-100 font-medium mb-6">
                Out of Stock
              </div>
            )}

            <div className="text-xs text-slate-500 dark:text-slate-400">
              <p>✓ 30-day money-back guarantee</p>
              <p>✓ Secure checkout</p>
              <p>✓ Verified buyer protection</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-12">
          <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onQuickView={() => {}}
                  showWishlist={true}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
