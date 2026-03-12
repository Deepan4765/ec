import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '../components/product/ProductCard'
import { QuickViewModal } from '../components/product/QuickViewModal'
import { SkeletonProductCard } from '../components/ui/Skeleton'
import { getBestSellers, getProducts } from '../services/products'
import { getCategories } from '../services/categories'

export const Home = () => {
  const [bestSellers, setBestSellers] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [sellers, cats] = await Promise.all([
          getBestSellers(),
          getCategories(),
        ])
        setBestSellers(sellers)
        setCategories(cats.slice(0, 6))
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <circle cx="200" cy="200" r="300" fill="currentColor" />
            <circle cx="800" cy="800" r="300" fill="currentColor" />
          </svg>
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Welcome to Aster
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8">
              Discover amazing products across all categories with exclusive deals and free shipping on orders over $50.
            </p>
            <Link to="/category" className="btn-primary inline-flex items-center gap-2">
              Shop Now
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Tiles */}
      <section className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Free Shipping', desc: 'On orders over $50', icon: '🚚' },
            { title: 'Easy Returns', desc: '30-day return policy', icon: '↩️' },
            { title: '24/7 Support', desc: 'Always here to help', icon: '💬' },
          ].map((promo, i) => (
            <div
              key={i}
              className="card p-6 text-center hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              <div className="text-4xl mb-3">{promo.icon}</div>
              <h3 className="font-bold text-slate-900 dark:text-white">{promo.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{promo.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-custom py-12">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="card p-4 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3`}>
                <span className="text-2xl">📦</span>
              </div>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container-custom py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Best Sellers
          </h2>
          <Link
            to="/category"
            className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold flex items-center gap-2"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="grid-responsive">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <SkeletonProductCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid-responsive">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* Featured Banner */}
      <section className="container-custom py-12">
        <div className="bg-accent-50 dark:bg-accent-900/20 rounded-lg p-8 md:p-16 text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Summer Sale - Up to 50% Off
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Limited time offer on selected products. Use code SUMMER50 at checkout.
          </p>
          <Link to="/category" className="btn-primary inline-block">
            Explore Deals
          </Link>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
