import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Tabs } from '../components/ui/Tabs'
import { Breadcrumbs } from '../components/ui/Breadcrumbs'

export const Auth = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('login')
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })
  const [signupData, setSignupData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    // Mock login
    localStorage.setItem('user', JSON.stringify({
      email: loginData.email,
      name: 'User',
    }))
    navigate('/')
  }

  const handleSignupSubmit = (e) => {
    e.preventDefault()
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match')
      return
    }
    // Mock signup
    localStorage.setItem('user', JSON.stringify({
      email: signupData.email,
      name: `${signupData.firstName} ${signupData.lastName}`,
    }))
    navigate('/')
  }

  const tabs = [
    {
      id: 'login',
      label: 'Login',
      content: (
        <div className="max-w-md mx-auto">
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                className="input-field"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Login
            </button>
            <p className="text-center text-sm text-slate-600 dark:text-slate-400">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setActiveTab('signup')}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                Sign up
              </button>
            </p>
          </form>
        </div>
      ),
    },
    {
      id: 'signup',
      label: 'Sign Up',
      content: (
        <div className="max-w-md mx-auto">
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={signupData.firstName}
                  onChange={handleSignupChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={signupData.lastName}
                  onChange={handleSignupChange}
                  className="input-field"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={signupData.email}
                onChange={handleSignupChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={signupData.password}
                onChange={handleSignupChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 dark:text-white mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={signupData.confirmPassword}
                onChange={handleSignupChange}
                className="input-field"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Sign Up
            </button>
            <p className="text-center text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                Login
              </button>
            </p>
          </form>
        </div>
      ),
    },
  ]

  return (
    <div className="container-custom py-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Auth' }]} />

      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">
          ⭐ Aster
        </h1>

        <div className="card p-8">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>

        <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-6">
          This is a demo. Use any credentials to login.
        </p>
      </div>
    </div>
  )
}
