import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export const WishlistContext = createContext()

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useLocalStorage('wishlist', [])

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prevWishlist) => {
        const exists = prevWishlist.some((item) => item.id === product.id)
        if (exists) {
          return prevWishlist.filter((item) => item.id !== product.id)
        } else {
          return [...prevWishlist, product]
        }
      })
    },
    [setWishlist]
  )

  const isInWishlist = useCallback(
    (productId) => {
      return wishlist.some((item) => item.id === productId)
    },
    [wishlist]
  )

  const removeFromWishlist = useCallback(
    (productId) => {
      setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== productId))
    },
    [setWishlist]
  )

  const value = {
    wishlist,
    toggleWishlist,
    isInWishlist,
    removeFromWishlist,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
