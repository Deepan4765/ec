import { useState, useEffect } from 'react'
import { Tabs } from '../components/ui/Tabs'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'

export const Profile = () => {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('orders')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    currentPassword: '',
    newPassword: '',
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const parsed = JSON.parse(userData)
      setUser(parsed)
      setFormData({
        ...formData,
        firstName: parsed.name?.split(' ')[0] || '',
        lastName: parsed.name?.split(' ')[1] || '',
        email: parsed.email || '',
      })
    }
  }, [])

  if (!user) {
    return (
      <div className="container-custom py-12 text-center">
        <p className="text-slate-600 dark:text-slate-400">
          Please log in to view your profile.
        </p>
      </div>
    )
  }

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2024-02-15',
      total: 299.99,
      status: 'Delivered',
      items: 3,
    },
    {
      id: 'ORD-002',
      date: '2024-02-10',
      total: 149.98,
      status: 'In Transit',
      items: 2,
    },
    {
      id: 'ORD-003',
      date: '2024-02-05',
      total: 89.99,
      status: 'Delivered',
      items: 1,
    },
  ]

  const mockAddresses = [
    {
      id: 1,
      type: 'Home',
      address: '123 Main St',
      city: 'New York',
      zip: '10001',
      default: true,
    },
    {
      id: 2,
      type: 'Work',
      address: '456 Park Ave',
      city: 'New York',
      zip: '10002',
      default: false,
    },
  ]

  const tabs = [
    {
      id: 'orders',
      label: 'My Orders',
      content: (
        <div className="space-y-4">
          {mockOrders.map((order) => (
            <div key={order.id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{order.id}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-slate-900 dark:text-white">
                  ${order.total.toFixed(2)}
                </p>
                <p
                  className={`text-sm ${
                    order.status === 'Delivered'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-blue-600 dark:text-blue-400'
                  }`}
                >
                  {order.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'addresses',
      label: 'Addresses',
      content: (
        <div className="space-y-4">
          {mockAddresses.map((addr) => (
            <div key={addr.id} className="card p-4">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-slate-900 dark:text-white">
                  {addr.type}
                </h4>
                {addr.default && (
                  <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-100 px-2 py-1 rounded">
                    Default
                  </span>
                )}
              </div>
              <p className="text-slate-600 dark:text-slate-400">{addr.address}</p>
              <p className="text-slate-600 dark:text-slate-400">
                {addr.city}, {addr.zip}
              </p>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'settings',
      label: 'Settings',
      content: (
        <form className="space-y-4 max-w-md">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                First Name
              </label>
              <input
                type="text"
                value={formData.firstName}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Last Name
              </label>
              <input
                type="text"
                value={formData.lastName}
                className="input-field"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              className="input-field"
            />
          </div>
          <hr className="border-slate-200 dark:border-slate-700 my-6" />
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Change Password
          </h3>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              Current Password
            </label>
            <input
              type="password"
              placeholder="Enter current password"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
              New Password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              className="input-field"
            />
          </div>
          <button type="submit" className="btn-primary">
            Save Changes
          </button>
        </form>
      ),
    },
  ]

  return (
    <div className="container-custom py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Profile' }]} />

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
        My Profile
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">
        Welcome, {user.name}!
      </p>

      <div className="card p-6">
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}
