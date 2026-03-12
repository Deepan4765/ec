import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, MapPin, CreditCard, CheckCircle } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'
import { Tabs } from '../components/ui/Tabs'

export const Checkout = () => {
  const navigate = useNavigate()
  const { cart, getCartTotal, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Simulate order placement
      const orderId = 'ORD-' + Date.now()
      clearCart()
      navigate(`/order-confirmation?orderId=${orderId}`)
    }
  }

  const steps = [
    {
      id: 1,
      label: 'Shipping',
      icon: <MapPin size={20} />,
    },
    {
      id: 2,
      label: 'Payment',
      icon: <CreditCard size={20} />,
    },
    {
      id: 3,
      label: 'Review',
      icon: <CheckCircle size={20} />,
    },
  ]

  if (cart.length === 0) {
    return (
      <div className="container-custom py-12 text-center">
        <p className="text-slate-600 dark:text-slate-400 mb-4">Your cart is empty</p>
        <Link to="/category" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    )
  }

  const subtotal = getCartTotal()
  const tax = subtotal * 0.1
  const shipping = subtotal > 50 ? 0 : 10
  const total = subtotal + tax + shipping

  return (
    <div className="container-custom py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Checkout' }]} />

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Checkout</h1>

      {/* Steps */}
      <div className="flex justify-between mb-8">
        {steps.map((s, idx) => (
          <div key={s.id} className="flex-1">
            <div className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                  s.id <= step ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                {s.icon}
              </div>
              <p
                className={`ml-2 font-medium ${
                  s.id <= step
                    ? 'text-primary-600'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {s.label}
              </p>
              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-4 ${
                    s.id < step
                      ? 'bg-primary-600'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === 1 && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Shipping Address
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                  <input
                    type="text"
                    name="zip"
                    placeholder="ZIP Code"
                    value={formData.zip}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Continue to Payment
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Payment Information
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="4532 1234 5678 9010"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                      Exp. Date
                    </label>
                    <input
                      type="text"
                      name="cardExpiry"
                      placeholder="MM/YY"
                      value={formData.cardExpiry}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                      CVC
                    </label>
                    <input
                      type="text"
                      name="cardCvc"
                      placeholder="123"
                      value={formData.cardCvc}
                      onChange={handleChange}
                      className="input-field"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1"
                  >
                    Back
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    Review Order
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="card p-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Order Review
              </h2>
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Shipping to:</p>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {formData.firstName} {formData.lastName}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{formData.address}</p>
                  <p className="text-slate-600 dark:text-slate-400">
                    {formData.city}, {formData.zip}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
                <button onClick={handleSubmit} className="btn-primary flex-1">
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Order Summary</h3>

            <div className="space-y-2 max-h-64 overflow-y-auto mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 flex justify-between">
              <span className="font-bold text-slate-900 dark:text-white">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
