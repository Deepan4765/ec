import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { Header } from './components/header/Header'
import { MegaMenu } from './components/navigation/MegaMenu'
import { Footer } from './components/navigation/Footer'
import { Toast } from './components/ui/Toast'
import { Home } from './pages/Home'
import { Category } from './pages/Category'
import { Product } from './pages/Product'
import { Cart } from './pages/Cart'
import { Checkout } from './pages/Checkout'
import { OrderConfirmation } from './pages/OrderConfirmation'
import { Auth } from './pages/Auth'
import { Profile } from './pages/Profile'
import { Wishlist } from './pages/Wishlist'
import { NotFound } from './pages/NotFound'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { useCart } from './hooks/useCart'
import './index.css'

function AppContent() {
  const [isDark, setIsDark] = useState(false)
  const { toastMessage, setToastMessage } = useCart()

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (isDark) {
      document.documentElement.classList.remove('dark')
    } else {
      document.documentElement.classList.add('dark')
    }
  }

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-200">
        <Header onThemeToggle={toggleTheme} isDark={isDark} />
        <MegaMenu />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category" element={<Category />} />
            <Route path="/category/:slug" element={<Category />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

        {toastMessage && (
          <Toast
            message={toastMessage.message}
            type={toastMessage.type}
            onClose={() => setToastMessage(null)}
          />
        )}
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </Router>
  )
}

export default App
