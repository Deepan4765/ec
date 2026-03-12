import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { ProductCard } from '../components/product/ProductCard'
import { QuickViewModal } from '../components/product/QuickViewModal'
import { FiltersPanel } from '../components/product/FiltersPanel'
import { Pagination } from '../components/ui/Pagination'
import { SkeletonProductCard } from '../components/ui/Skeleton'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { getProducts } from '../services/products'
import { getCategoryBySlug, getCategories } from '../services/categories'

export const Category = () => {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState(null)
  const [filteredProducts, setFilteredProducts] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    brands: [],
    minRating: 0,
    sort: searchParams.get('sort') || 'popular',
  })
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 12

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const data = await getProducts({
          category: slug,
          search: searchParams.get('search'),
          sortBy: filters.sort,
          page: currentPage,
          pageSize,
          minPrice: filters.priceRange[0],
          maxPrice: filters.priceRange[1],
          minRating: filters.minRating,
          brand: filters.brands[0],
        })

        if (slug) {
          const cat = await getCategoryBySlug(slug)
          setCategory(cat)
        }

        setFilteredProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
        setFilteredProducts({ products: [], total: 0, totalPages: 0 })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [slug, filters, currentPage, searchParams])

  const handleFilterChange = (key, value) => {
    setCurrentPage(1)
    if (key === 'clear') {
      setFilters({
        priceRange: [0, 1000],
        brands: [],
        minRating: 0,
        sort: 'popular',
      })
    } else {
      setFilters({ ...filters, [key]: value })
    }
  }

  const handleSort = (sortBy) => {
    setCurrentPage(1)
    setFilters({ ...filters, sort: sortBy })
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: category?.name || 'Products' },
  ]

  if (searchParams.get('search')) {
    breadcrumbItems[1] = {
      label: `Search: ${searchParams.get('search')}`,
    }
  }

  return (
    <div className="min-h-screen">
      <div className="container-custom py-6">
        <Breadcrumbs items={breadcrumbItems} />
      </div>

      <div className="container-custom pb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
          {category?.name || 'All Products'}
        </h1>
        {filteredProducts && (
          <p className="text-slate-600 dark:text-slate-400">
            {filteredProducts.total} products
          </p>
        )}
      </div>

      <div className="bg-slate-50 dark:bg-slate-800">
        <div className="container-custom py-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Sort by:
            </span>
            <select
              value={filters.sort}
              onChange={(e) => handleSort(e.target.value)}
              className="input-field py-2 text-sm"
              aria-label="Sort products"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <FiltersPanel onFilterChange={handleFilterChange} />
            </div>
          </aside>

          {/* Products */}
          <main className="lg:col-span-3">
            {loading ? (
              <div className="grid-responsive">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                  <SkeletonProductCard key={i} />
                ))}
              </div>
            ) : filteredProducts?.products.length > 0 ? (
              <>
                <div className="grid-responsive">
                  {filteredProducts.products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={setSelectedProduct}
                    />
                  ))}
                </div>

                {filteredProducts.totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={filteredProducts.totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-slate-600 dark:text-slate-400 text-lg">
                  No products found matching your criteria.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      <QuickViewModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  )
}
