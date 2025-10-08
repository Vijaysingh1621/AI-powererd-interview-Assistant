import { useEffect, useCallback, useRef } from 'react'

export const useDebounce = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const timeoutRef = useRef<NodeJS.Timeout>()
  const callbackRef = useRef(callback)

  // Update callback ref when callback changes
  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args)
      }, delay)
    },
    [delay]
  ) as T

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return debouncedCallback
}

export const useOptimizedScroll = (
  callback: () => void,
  delay: number = 16 // ~60fps
) => {
  const debouncedCallback = useDebounce(callback, delay)
  
  useEffect(() => {
    window.addEventListener('scroll', debouncedCallback, { passive: true })
    return () => window.removeEventListener('scroll', debouncedCallback)
  }, [debouncedCallback])
}