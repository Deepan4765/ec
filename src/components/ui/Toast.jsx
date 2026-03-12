export const Toast = ({ message, type = 'success', onClose }) => {
  const bgColor = {
    success: 'bg-green-500 dark:bg-green-600',
    error: 'bg-red-500 dark:bg-red-600',
    info: 'bg-blue-500 dark:bg-blue-600',
    warning: 'bg-yellow-500 dark:bg-yellow-600',
  }[type]

  return (
    <div
      className={`fixed bottom-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in z-50`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3">
        <span>{message}</span>
        <button
          onClick={onClose}
          className="text-white hover:opacity-80 transition-opacity"
          aria-label="Close notification"
        >
          ×
        </button>
      </div>
    </div>
  )
}
