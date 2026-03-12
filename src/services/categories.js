import categories from '../data/categories.json'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const getCategories = async () => {
  await delay(200)
  return categories
}

export const getCategoryBySlug = async (slug) => {
  await delay(200)
  const category = categories.find((c) => c.slug === slug)
  if (!category) {
    throw new Error('Category not found')
  }
  return category
}

export const getCategoryById = async (id) => {
  await delay(200)
  const category = categories.find((c) => c.id === id)
  if (!category) {
    throw new Error('Category not found')
  }
  return category
}
