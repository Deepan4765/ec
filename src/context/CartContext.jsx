import { createContext, useState, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useLocalStorage('cart', [])
  const [toastMessage, setToastMessage] = useState(null)

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type })
    setTimeout(() => setToastMessage(null), 3000)
  }

  const addToCart = useCallback((product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      let newCart

      if (existingItem) {
        newCart = prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock || 100) }
            : item
        )
      } else {
        newCart = [...prevCart, { ...product, quantity }]
      }

      showToast(`${product.name} added to cart!`, 'success')
      return newCart
    })
  }, [setCart])

  const removeFromCart = useCallback((productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
    showToast('Item removed from cart', 'info')
  }, [setCart])

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(quantity, item.stock || 100) }
          : item
      )
    )
  }, [setCart, removeFromCart])

  const clearCart = useCallback(() => {
    setCart([])
    showToast('Cart cleared', 'info')
  }, [setCart])

  const getCartTotal = useCallback(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }, [cart])

  const getCartItemsCount = useCallback(() => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }, [cart])

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    toastMessage,
    setToastMessage,
    showToast,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
