// Performance optimization utilities

// Intersection Observer for lazy loading
export const createIntersectionObserver = (
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit = {}
) => {
  if (typeof window === 'undefined') return null
  
  return new IntersectionObserver(callback, {
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  })
}

// Preload critical resources
export const preloadCriticalResources = async () => {
  try {
    // Preload fonts
    await document.fonts.ready

    // Preload critical images (first few images that appear above the fold)
    const criticalImages = [
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vackground-com-agUC-v_D1iI-unsplash.jpg-pDc7YFeKWRKuQUIfTDRQbL5KvVGdKz.jpeg',
    ]

    const imagePromises = criticalImages.map(src => {
      return new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = resolve
        img.onerror = reject
        img.src = src
      })
    })

    await Promise.allSettled(imagePromises)
  } catch (error) {
    console.warn('Error preloading critical resources:', error)
  }
}

// Reduce motion for users who prefer it
export const respectsReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Optimize animations based on user preferences
export const getOptimizedAnimationConfig = () => {
  const reduceMotion = respectsReducedMotion()
  
  return {
    duration: reduceMotion ? 0.1 : 1.5,
    type: reduceMotion ? 'tween' : 'spring',
    bounce: reduceMotion ? 0 : 0.3,
    stagger: reduceMotion ? 0 : 0.1
  }
}

// Throttle function for performance
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Lazy load images that are not critical
export const lazyLoadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.loading = 'lazy'
    img.src = src
  })
}

// Performance monitoring
export const measurePerformance = (name: string) => {
  if (typeof window === 'undefined') return { end: () => {} }
  
  const startTime = performance.now()
  
  return {
    end: () => {
      const endTime = performance.now()
      console.log(`${name} took ${endTime - startTime} milliseconds`)
    }
  }
}