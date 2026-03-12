import { useCallback } from 'react'

export const useDebounce = (callback, delay) => {
  const timeoutRef = useCallback(
    (...args) => {
      let timeout
      return function debouncedFunction() {
        clearTimeout(timeout)
        timeout = setTimeout(() => callback(...args), delay)
      }
    },
    [callback, delay]
  )

  return timeoutRef
}
