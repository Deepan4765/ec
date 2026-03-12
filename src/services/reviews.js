import reviews from '../data/reviews.json'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const getReviewsByProductId = async (productId) => {
  await delay(300)
  return reviews.filter((r) => r.productId === parseInt(productId))
}

export const submitReview = async (productId, review) => {
  await delay(600)
  return {
    id: Date.now(),
    productId,
    date: new Date().toISOString().split('T')[0],
    verified: true,
    helpful: 0,
    ...review,
  }
}
