import { Link } from 'react-router-dom'

export const NotFound = () => {
  return (
    <div className="container-custom flex flex-col items-center justify-center py-24">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-primary-600 dark:text-primary-400 mb-4">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">
          Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track!
        </p>

        <div className="flex gap-4 justify-center">
          <Link to="/" className="btn-primary">
            Go to Home
          </Link>
          <Link to="/category" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>

        <div className="mt-12 text-6xl">🔍</div>
      </div>
    </div>
  )
}
