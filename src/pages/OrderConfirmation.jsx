import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle, ShoppingBag } from 'lucide-react'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { useCart } from '../hooks/useCart'

export const OrderConfirmation = () => {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId') || 'ORD-000000'
  const { cart } = useCart()

  const mockOrder = {
    id: orderId,
    date: new Date().toLocaleDateString(),
    items: [
      {
        id: 1,
        name: 'Premium Wireless Headphones',
        qty: 1,
        price: 299.99,
      },
    ],
    subtotal: 299.99,
    shipping: 0,
    tax: 29.99,
    total: 329.98,
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  }

  return (
    <div className="container-custom py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Order Confirmation' }]} />

      <div className="max-w-2xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mb-4 animate-fade-in">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Order Confirmed!
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Thank you for your purchase. We've sent a confirmation email to your inbox.
          </p>
          <p className="text-lg font-semibold text-primary-600 dark:text-primary-400">
            Order #{mockOrder.id}
          </p>
        </div>

        {/* Order Details */}
        <div className="card p-6 mb-6">
          <h2 className="font-bold text-slate-900 dark:text-white mb-4">Order Details</h2>

          <div className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Order Number</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {mockOrder.id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Order Date</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {mockOrder.date}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">
                Estimated Delivery
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {mockOrder.estimatedDelivery}
              </span>
            </div>
          </div>

          <h3 className="font-bold text-slate-900 dark:text-white mt-6 mb-3">
            Items
          </h3>

          <div className="space-y-3 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
            {mockOrder.items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  {item.name} x {item.qty}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Subtotal</span>
              <span>${mockOrder.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Tax</span>
              <span>${mockOrder.tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700 pt-4 flex justify-between">
            <span className="font-bold text-slate-900 dark:text-white">Total</span>
            <span className="text-2xl font-bold text-primary-600">
              ${mockOrder.total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/category" className="btn-secondary block text-center">
            Continue Shopping
          </Link>
          <Link to="/profile" className="btn-primary block text-center">
            View Orders
          </Link>
        </div>
      </div>
    </div>
  )
}
