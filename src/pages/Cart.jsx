import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { Price } from '../components/ui/Price'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { EmptyState } from '../components/ui/EmptyState'

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

  if (cart.length === 0) {
    return (
      <div className="container-custom py-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Add some products to get started with your shopping!"
          action={
            <Link to="/category" className="btn-primary">
              Continue Shopping
            </Link>
          }
        />
      </div>
    )
  }

  const subtotal = getCartTotal()
  const tax = subtotal * 0.1
  const shipping = subtotal > 50 ? 0 : 10
  const total = subtotal + tax + shipping

  return (
    <div className="container-custom py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="card p-4 flex gap-4 hover:shadow-lg transition-shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">
                <Link
                  to={`/product/${item.id}`}
                  className="font-semibold text-slate-900 dark:text-white hover:text-primary-600 transition-colors"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {item.specifications?.brand}
                </p>
                <Price price={item.price} size="md" className="mt-2" />
              </div>

              <div className="flex flex-col items-center gap-4">
                <QuantityStepper
                  value={item.quantity}
                  onChange={(qty) => updateQuantity(item.id, qty)}
                  max={item.stock}
                />
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                  aria-label="Remove from cart"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="text-right">
                <p className="font-bold text-slate-900 dark:text-white">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <span className="font-bold text-slate-900 dark:text-white">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                ${total.toFixed(2)}
              </span>
            </div>

            {shipping > 0 && (
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 p-3 bg-slate-50 dark:bg-slate-800 rounded">
                🎉 Add ${(50 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}

            <Link to="/checkout" className="btn-primary w-full block text-center mb-3">
              Proceed to Checkout
            </Link>

            <Link
              to="/category"
              className="btn-secondary w-full text-center block mb-4"
            >
              Continue Shopping
            </Link>

            <button
              onClick={clearCart}
              className="text-sm text-red-600 dark:text-red-400 hover:text-red-700 w-full py-2"
              aria-label="Clear cart"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
