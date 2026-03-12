import products from '../data/products.json'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const getProducts = async (filters = {}) => {
  await delay(500)

  let filtered = [...products]

  if (filters.category) {
    filtered = filtered.filter((p) => p.category === filters.category)
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    )
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice)
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice)
  }

  if (filters.minRating !== undefined) {
    filtered = filtered.filter((p) => p.rating >= filters.minRating)
  }

  if (filters.brand) {
    filtered = filtered.filter((p) => p.specifications?.brand === filters.brand)
  }

  // Sort
  if (filters.sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (filters.sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price)
  } else if (filters.sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating)
  } else if (filters.sortBy === 'newest') {
    // Just reverse for demo
    filtered.reverse()
  } else {
    // Default: popular (by review count)
    filtered.sort((a, b) => b.reviewCount - a.reviewCount)
  }

  // Pagination
  const page = filters.page || 1
  const pageSize = filters.pageSize || 12
  const start = (page - 1) * pageSize
  const paginatedProducts = filtered.slice(start, start + pageSize)

  return {
    products: paginatedProducts,
    total: filtered.length,
    page,
    pageSize,
    totalPages: Math.ceil(filtered.length / pageSize),
  }
}

export const getProductById = async (id) => {
  await delay(300)
  const product = products.find((p) => p.id === parseInt(id))
  if (!product) {
    throw new Error('Product not found')
  }
  return product
}

export const getRelatedProducts = async (productId, limit = 4) => {
  await delay(400)
  const product = products.find((p) => p.id === productId)
  if (!product) return []

  return products
    .filter(
      (p) =>
        p.id !== productId &&
        (p.category === product.category ||
          p.tags.some((tag) => product.tags.includes(tag)))
    )
    .slice(0, limit)
}

export const searchProducts = async (query) => {
  await delay(300)
  const queryLower = query.toLowerCase()
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(queryLower) ||
        p.description.toLowerCase().includes(queryLower) ||
        p.tags.some((tag) => tag.toLowerCase().includes(queryLower))
    )
    .slice(0, 8)
}

export const getBestSellers = async () => {
  await delay(300)
  return products.filter((p) => p.isBestSeller).slice(0, 8)
}
